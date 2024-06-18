import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import StepOneComponent from "./StepOneComponent";
import StepTwoComponent from "./StepTwoComponent";
import { useFormik, useFormikContext } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { RecipeManagerValidationSchema } from "./RecipeManagerValidationSchema";
import UseApi from "../../CustomComponents/UseApi";
import useApiPut from "../../CustomComponents/UseApiPut";
import useApiPost from "../../CustomComponents/UseApiPost";
import swal from "sweetalert";
import { AddDependency, ResetAddRecipeManger } from "../../Features/RecipeSlice";
import axios from "axios";

const CreateRecipeForm = ({ setStep }) => {
  const [stepOne, setStepOne] = useState(true);
  const [stepTwo, setStepTwo] = useState(true);
  const [archiveRecipe, setArchiveRecipe] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [productData, setProductData] = useState(null);
  const [isRecipeVisible, setIsRecipeVisible] = useState(false);

  const initialValues = {
    Product: [],
    Equipment: [],
    RecipeName: "",
    Description: "",
    Template: [],
    AMBR: [],
    CCNumber: "",
  };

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
      console.log(values, "form values");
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
  const dispatch = useDispatch();
  console.log(JSON.stringify(values), "values");
  const { recipeError, recipeData } = useApiPost("/Recipes/Save", values);
  const Dynamicerrors = useSelector((state) => state.RMS.Dynamicerrors);
  console.log(Dynamicerrors,"Dynamicerrors");
  console.log();
  const handleNextClick = () => {
    if(Dynamicerrors){
      setTimeout(() => {
        console.log(errors, "Errors");
        console.log(Object.keys(errors).length > 0, "Errors pending?");
        if (Object.keys(errors).length > 0) {
          console.log(errors, "Errors ");
          return;
        }
      }, 0);
      setStepOne(false);
      setStepTwo(true);
      // Other logic related to moving to the next step
    }
    //handleSubmit();
   
  };

  const handleBackClick = () => {
    setStepOne(true);
    setStepTwo(false);
    // Other logic related to moving back to the previous step
  };

  const handleExitCreate = () => {
    setStep("main");
  };

  //Api calls
  // Equipment
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments");
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Product
  const equipmentId = useSelector(
    (state) => state.RMS.RecipeManager.equipment.value
  );
  const { error: ProductError, data: ProductData } = UseApi("Products", {
    equipmentId,
  });
  console.log(ProductData, "Product data");
  console.log(equipmentId, "EquipmentId");
  console.log("Equipment", equipmentId);
  useEffect(() => {
    if (ProductData) {
      setProductData(ProductData);
    }
  }, [ProductData]);
  const RecipeId = useSelector((state) => state.RMS.RecipeID);
  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  console.log(JSON.stringify(ApiRecipeData),"ApiRecipeData12345");
  const { postData, error: Saveerror, data: saveData } = useApiPost();
  const StepOneCreation = useSelector((state) => state.RMS.CreateSetone);
  const transformApiResponse = (apiResponse) => {
    if (!apiResponse || typeof apiResponse !== 'object') {
      console.error('Invalid apiResponse:', apiResponse);
      return [];
    }
    
    return Object.keys(apiResponse).map((groupKey) => {
      return {
        GroupName: groupKey,
        Tags: apiResponse[groupKey]
      };
    });
  };
  
  const transformedResponse = transformApiResponse(ApiRecipeData);
  console.log(transformedResponse,"transformedResponsejanas");

  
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
        group.Tags.forEach((tag, tagIndex) => {
            let paramValue = tag.ParamValue;
            if (typeof paramValue === 'object' && paramValue !== null) {
                paramValue = paramValue.value;
            }
            acc.push({
                tagId:tag.TagId,
                value: paramValue
            });
        });
        return acc;
    }, [])
};

const handleSaveRecipe = async () => {
  handleSubmit();
  try {
    const response = await axios.post(
      "http://ec2-15-207-209-96.ap-south-1.compute.amazonaws.com:16700/api/Recipe/Save",
      TemplateBody
    );

    const EditData = response.data;
    console.log(response.data, "approveData");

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
    dispatch(ResetAddRecipeManger())
    dispatch(AddDependency(1))
  }, 5001);
};


  const apiResponse = {
    "Group 1": [
      {
        TagName: "Speed",
        TagAddress: "T001",
        type: "dropdown",
        name: "BlenderSpeed",
        options: ["Low", "Medium", "High"],
        ParamValue: "Medium",
        values: {
          Description: "Measure speed",
          UnitofMeasure: "RPM",
          Minimumvalue: "100",
          Maximumvalue: "1000",
        },
      },
      {
        TagName: "Temperature",
        TagAddress: "T002",
        type: "text",
        name: "TemperatureControl",
        options: "",
        ParamValue: "450",
        values: {
          Description: "Measure temperature",
          UnitofMeasure: "°C",
          Minimumvalue: "0",
          Maximumvalue: "1000",
        },
      },
    ],
    "Group 2": [
      {
        TagName: "Pressure",
        TagAddress: "T003",
        type: "text",
        name: "PressureSensor",
        options: "",
        ParamValue: "25",
        values: {
          Description: "Measure pressure",
          UnitofMeasure: "psi",
          Minimumvalue: "0",
          Maximumvalue: "50",
        },
      },
      {
        TagName: "Flow",
        TagAddress: "T004",
        type: "dropdown",
        name: "FlowRate",
        options: ["Low", "Medium", "High"],
        ParamValue: "5",
        values: {
          Description: "Measure flow rate",
          UnitofMeasure: "L/min",
          Minimumvalue: "0",
          Maximumvalue: "10",
        },
      },
    ],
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
          apiResponse={apiResponse}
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
