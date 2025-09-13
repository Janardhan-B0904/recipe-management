/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: This component manages the creation of recipes through a multi-step form, utilizing reusable components for each step. It handles validation, API calls for data retrieval, and submission of recipe details to a backend server.
* Time Stamp: 19-06-2024
*/

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import StepOneComponent from "./StepOneComponent";
import StepTwoComponent from "./StepTwoComponent";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { RecipeManagerValidationSchema } from "./RecipeManagerValidationSchema";
import UseApi from "../../CustomComponents/UseApi";
import useApiPost from "../../CustomComponents/UseApiPost";
import swal from "sweetalert";
import { AddDependency, ResetAddRecipeManger } from "../../Features/RecipeSlice";
import axios from "axios";
import { RecipeBaseUrl } from "../../RecipeApi/RecipeAPI";

const CreateRecipeForm = ({ setStep }) => {
  // State variables initialization
  const [stepOne, setStepOne] = useState(true);
  const [stepTwo, setStepTwo] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [productData, setProductData] = useState(null);

  // Initial values for formik form
  const initialValues = {
    Product: [],
    Equipment: [],
    RecipeName: "",
    Description: "",
    Template: [],
    AMBR: [],
    CCNumber: "",
  };

  // Formik setup
  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    errors,
    setFieldValue,
    isValidating,
    setSubmitting,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: RecipeManagerValidationSchema,
    onSubmit: (values) => {
      if (!recipeError) {
        swal({
          title: "Complete !",
          text: "Created Recipe Sucessfully!",
          icon: "success",
          timer: 5000,
          buttons: false,
        });
      } else {
        swal({
          title: "Failed !",
          text: "Something went wrong! Please try again",
          icon: "failure",
          timer: 5000,
          buttons: false,
        });
      }
      setStep("main");
    },
  });

  // Redux setup
  const dispatch = useDispatch();
  const { recipeError, recipeData } = useApiPost("/Recipes/Save", values);
  const Dynamicerrors = useSelector((state) => state.RMS.Dynamicerrors);

  // Function to handle moving to the next step
  const handleNextClick = () => {
    if (Dynamicerrors) {
      setTimeout(() => {
       
        if (Object.keys(errors).length > 0) {
          return;
        }
      }, 0);
      setStepOne(false);
      setStepTwo(true);
    }
  };

  // Function to handle moving back to the previous step
  const handleBackClick = () => {
    setStepOne(true);
    setStepTwo(false);
  };

  // Function to exit and go back to main screen
  const handleExitCreate = () => {
    setStep("main");
  };

  // API calls
  // Equipment API call
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments");
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));

  // Product API call
  const equipmentId = useSelector(
    (state) => state.RMS.RecipeManager.equipment.value
  );
  const { error: ProductError, data: ProductData } = UseApi("Products", {
    equipmentId,
  });

  // Update product data based on API response
  useEffect(() => {
    if (ProductData) {
      setProductData(ProductData);
    }
  }, [ProductData]);

  // Redux selectors
  const RecipeId = useSelector((state) => state.RMS.RecipeID);
  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  const StepOneCreation = useSelector((state) => state.RMS.CreateSetone);

  // Function to transform API response into required format
  const transformApiResponse = (apiResponse) => {
    if (!apiResponse || typeof apiResponse !== "object") {
      console.error("Invalid apiResponse:", apiResponse);
      return [];
    }
    
    return Object.keys(apiResponse).map((groupKey) => ({
      GroupName: groupKey,
      Tags: apiResponse[groupKey],
    }));
  };

  const transformedResponse = transformApiResponse(ApiRecipeData);

  // Body for recipe creation
  const TemplateBody = {
    recipeId: RecipeId,
    userId: 0,
    recipeName: StepOneCreation?.RecipeName,
    description: StepOneCreation?.Description,
    recipeTemplateId: StepOneCreation?.Template?.value,
    equipmentId: StepOneCreation?.Equipment?.value,
    productId: StepOneCreation?.Product?.value,
    ambrId: StepOneCreation?.AMBR?.value,
    ccNumber: StepOneCreation?.CCNumber,
    tags: transformedResponse?.reduce((acc, group) => {
      group.Tags.forEach((tag) => {
        let paramValue = tag.ParamValue;
        if (typeof paramValue === "object" && paramValue !== null) {
          paramValue = paramValue.value;
        }
        acc.push({
          tagId: tag.TagId,
          value: paramValue,
        });
      });
      return acc;
    }, []),
  };

  // Function to handle saving recipe
  const handleSaveRecipe = async () => {
    handleSubmit();
    try {
      const response = await axios.post(
        `${RecipeBaseUrl}Recipe/Save`,
        TemplateBody
      );

      const EditData = response.data;

      if (EditData.StatusCode === 1) {
        swal({
          title: "Complete!",
          text: EditData.Message,
          icon: "success",
          timer: 5000,
          buttons: false,
        });
        handleExitCreate();
      } else {
        swal({
          title: "Error!",
          text: EditData.Message,
          icon: "error",
          timer: 5000,
          buttons: false,
        });
      }
    } catch (error) {
      console.error("Error saving recipe:", error);
      const errorMessage = error.response?.data?.Message || "An error occurred in Recipe Saved.";
      swal({
        title: "Error!",
        text: errorMessage,
        icon: "error",
        timer: 5000,
        buttons: false,
      });
    }

    setTimeout(() => {
      handleBackClick();
      dispatch(ResetAddRecipeManger());
      dispatch(AddDependency(1));
    }, 5001);
  };

  return (
    <>
      {stepOne ? (
        <StepOneComponent
          handleExitCreate={handleExitCreate}
          handleNextClick={handleNextClick}
        />
      ) : stepTwo ? (
        <StepTwoComponent
          StepOneCreation={StepOneCreation}
          handleBackClick={handleBackClick}
          handleSaveRecipe={handleSaveRecipe}
        />
      ) : (
        <Box />
      )}
    </>
  );
};

export default CreateRecipeForm;
