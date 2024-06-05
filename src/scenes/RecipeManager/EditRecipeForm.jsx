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
  }
  const { values, handleBlur, handleChange, handleSubmit, errors, setFieldValue } = useFormik({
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
  const RecipeId =  useSelector((state) => state.RMS.RecipeID);
  const {error: recipeError,data: recipeData } = UseApi(`Recipe/${RecipeId}`);
  const RecipeRowData = recipeData?.ObjectResult;

  console.log(RecipeRowData,"RecipeRowData");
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
  }

  //Api calls
  // Equipment
  const { error: EquipmentError, data: RecipeData } = UseApi("Equipments");
  const EditRecipeData = RecipeData?.ObjectResult;
  
 

  

  const { postData, error: Saveerror, data: saveData } = useApiPost();
const EditResponse=saveData;
console.log(EditResponse,"EditResponse");
  const TemplateBody = {
  
      recipeId: RecipeId,
      recipeName: "string",
      description: "string",
      recipeTemplateId: 0,
      productId: 0,
      equipmentId: 0,
      ambrId: 0,
      ccNumber: "string",
      userId: 0,
      tags: [
        {
          tagId: 0,
          value: "string"
        }
      ]
      }

 
      const handleSaveRecipe = () => {
        handleSubmit();
        const response =  axios.post(
          "http://ec2-15-207-209-96.ap-south-1.compute.amazonaws.com:16700/api/Recipe/Edit"
         
        );
    
        const EditData = response.data;
        console.log(EditData, "approveData");
    
        if (EditData.StatusCode === 1) {
          swal({
            title: "Complete!",
            text: "Recipe Edited Successfully!",
            icon: "success",
            timer: 5000,
            buttons: false,
          });
        } else {
          swal({
            title: "Error!",
            text: "An error occurred in Recipe Edited .",
            icon: "error",
            timer: 5000,
            buttons: false,
          });
        }
        setTimeout(() => {
          
          handleBackClick();
        }, [5001]);
      };
    
     
 

 

  return (
    <>
      {stepOne ? (
        <StepOneComponent
          // apiResponse={RecipeRowData}
          handleExitCreate={handleExitEdit}
          // editRecipeData={RecipeRowData}
          // handleSubmit={handleSubmit}
          handleNextClick={handleNextClick}
          editRecipeManager ={RecipeRowData}
          edit={true}
        />
      ) : stepTwo ? (
        <StepTwoComponent
          apiResponse={RecipeRowData}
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
