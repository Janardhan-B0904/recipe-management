//same as create ,bind data values, set status to draft create and add recipe when saved

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import StepOneComponent from "./StepOneComponent";
import StepTwoComponent from "./StepTwoComponent";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { RecipeManagerValidationSchema } from "./RecipeManagerValidationSchema";
import UseApi from "../../CustomComponents/UseApi";
import useApiPut from "../../CustomComponents/UseApiPut";
import useApiPost from "../../CustomComponents/UseApiPost";
import swal from "sweetalert";
import axios from "axios";
import { AddDependency, AddRecipeManagerRowData, ResetAddRecipeManger } from "../../Features/RecipeSlice";

const EditRecipeForm = ({ setStep, recipeId }) => {
  const [stepOne, setStepOne] = useState(true);
  const [stepTwo, setStepTwo] = useState(true);
  const [archiveRecipe, setArchiveRecipe] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [productData, setProductData] = useState(null);
  const [isRecipeVisible, setIsRecipeVisible] = useState(false);

  const initialValues = {
    Product: [],
    Equipment: [],
    RecipeName: "",
    Description: "",
    AMBR: [],
    Template: [],
    CCNumber: "",
  };
  const formValues = {
    RecipeName: "Recipe-1",
    Description: "Some-desc",
    Equipment: { value: "Equip1", label: "Equip 1" },
    Product: { value: "Prod1", label: "Prod 1" },
    AMBR: { value: "AMBR1", label: "AMBR 1" },
    Template: { value: "Template2", label: "Template 2" },
    CCNumber: "CC-123",
  };
  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    errors,
    setFieldValue,
  } = useFormik({
    initialValues: formValues,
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
  const dispatch = useDispatch();
  const RecipeId = useSelector((state) => state.RMS.RecipeID);
  const { error: recipeError, data: recipeData } = UseApi(`Recipe/${RecipeId}`);
  const RecipeRowData = recipeData?.ObjectResult;

  useEffect(()=>{
    dispatch(AddRecipeManagerRowData(RecipeRowData?.Groups));
  },[RecipeRowData])

  console.log(RecipeRowData, "RecipeRowData");
  const handleNextClick = () => {
    setStepOne(false);
    setStepTwo(true);
    // Other logic related to moving to the next step
  };

  const handleBackClick = () => {
    setStepOne(true);
    setStepTwo(false);
    // Other logic related to moving back to the previous step
  };

  const handleExitEdit = () => {
    setStep("main");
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

  //Api calls
  // Equipment
  const { error: EquipmentError, data: RecipeData } = UseApi("Equipments");
  const EditRecipeData = RecipeData?.ObjectResult;
  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  const { postData, error: Saveerror, data: saveData } = useApiPost();
  const EditResponse = saveData;
  console.log(EditResponse, "EditResponse");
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
            let Tagid= tag.TagId;
            if (typeof paramValue === 'object' && paramValue !== null) {
                paramValue = paramValue.value;
            }
            acc.push({
              tagId:Tagid,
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
        "http://ec2-15-207-209-96.ap-south-1.compute.amazonaws.com:16700/api/Recipe/Edit",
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
      dispatch(AddDependency(2))
    }, 5001);
  };
  
  return (
    <>
      {stepOne ? (
        <StepOneComponent
        apiResponse={apiResponse}
          // apiResponse={RecipeRowData}
          handleExitCreate={handleExitEdit}
          // editRecipeData={RecipeRowData}
          // handleSubmit={handleSubmit}
          handleNextClick={handleNextClick}
          editRecipeManager={RecipeRowData}
         
          edit={true}
        />
      ) : stepTwo ? (
        <StepTwoComponent
          apiResponse={RecipeRowData}
          StepOneCreation={StepOneCreation}
          editRecipeManager={RecipeRowData}
          handleBackClick={handleBackClick}
          handleSaveRecipe={handleSaveRecipe}
        />
      ) : (
        <Box />
      )}
    </>
  );
};

export default EditRecipeForm;
