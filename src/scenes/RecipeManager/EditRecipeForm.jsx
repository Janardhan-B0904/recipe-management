//same as create ,bind data values, set status to draft create and add recipe when saved

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import StepOneComponent from "./StepOneComponent";
import StepTwoComponent from "./StepTwoComponent";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { RecipeManagerValidationSchema } from "./RecipeManagerValidationSchema";
import UseApi from "../../CustomComponents/UseApi";
import useApiPut from "../../CustomComponents/UseApiPut";
import useApiPost from "../../CustomComponents/UseApiPost";
import swal from "sweetalert";

const EditRecipeForm = ({ setStep }) => {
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
    Template:[],
    CCNumber: "",
  };
  const formValues ={
    RecipeName:"Recipe-1",
    Description:"Some-desc",
    Equipment:{value:"Equip1", label:"Equip 1"},
    Product:{value:"Prod1", label:"Prod 1"}, 
    AMBR:{value:"AMBR1", label:"AMBR 1"},
    Template:{value:"Template2", label:"Template 2"},
    CCNumber:"CC-123",
  }
  const { values, handleBlur, handleChange, handleSubmit, errors, setFieldValue } = useFormik({
    initialValues: formValues,
    validationSchema: RecipeManagerValidationSchema,
    onSubmit: (values) => {
      if(!recipeError){
        swal({
          title: "Complete !",
          text: "Created Recipe Sucessfully!",
          icon: "success",
          timer: 5000, 
          buttons: false, 
        });
      }else{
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
  const {recipeError,recipeData} = useApiPost("/Recipes/Edit",values);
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

  const handleExitEdit =() =>{
    setStep("main");
  }

  //Api calls
  // Equipment
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments");
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Product
  const { error: ProductError, data: ProductData } = UseApi("Products");
  const ProductOptions = ProductData?.ObjectResult.map((item) => ({
    value: item.ProductId,
    label: item.ProductName,
  }));
  // AMBR
  const { error: AMBRError, data: AMBRData } = UseApi("AMBR");
  const AMBROptions = AMBRData?.ObjectResult.map((item) => ({
    value: item.AMBRId,
    label: item.AMBRName,
  }));
  // Template
  const { error: TemplateError, data: TemplateData } = UseApi("Templates");
  
  const TemplateOptions = TemplateData?.ObjectResult.map((item) => ({
    value: item.TemplateId,
    label: item.TemplateName,
  }));

  const { archiveRecipeError, archiveRecipeData } = useApiPut(
    "ArchiveRecipe",
    archiveRecipe
  );

  //handleChanges
  const handleEquipmentChange = (selectedOption) => {
    values.Equipment = selectedOption;
    dispatch({
      type: "RMS/UpdateEquipment",
      payload: selectedOption,
      target: "RecipeManager",
    });
    handleSubmit();
  };
  const handleProductChange = (selectedOption) => {
    values.Product = selectedOption;
    dispatch({
      type: "RMS/UpdateProduct",
      payload: selectedOption,
      target: "RecipeManager",
    });
    handleSubmit();
  };
  const handleAMBRChange = (selectedOption) => {
    values.AssociatedMasterBatchRecord = selectedOption;
    dispatch({
      type: "RMS/UpdateAMBR",
      payload: selectedOption,
      target: "RecipeManager",
    });
    handleSubmit();
  };
  const handleTemplateChange = (selectedOption) => {
    values.template = selectedOption;
    dispatch({
      type: "RMS/UpdateTemplate",
      payload: selectedOption,
      target: "RecipeManager",
    });
    setIsRecipeVisible(true);
    handleSubmit();
  };
  const handleActions = (selection) => {
    setSelectedRow(selection[0]);
  };
  const handleSaveRecipe = () =>{
    handleSubmit();
  }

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
          Maximumvalue: "1000"
        }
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
          Maximumvalue: "1000"
        }
      }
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
          Maximumvalue: "50"
        }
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
          Maximumvalue: "10"
        }
      }
    ]
  };

  return (
    <>
      {stepOne ? (
        <StepOneComponent
        values={values}
        errors={errors}
        apiResponse={apiResponse}
        EquipmentOptions={EquipmentOptions}
        ProductOptions={ProductOptions}
        AMBROptions={AMBROptions}
        TemplateOptions={TemplateOptions}
        handleEquipmentChange={handleEquipmentChange}
        handleProductChange={handleProductChange}
        handleAMBRChange={handleAMBRChange}
        handleTemplateChange={handleTemplateChange}
        handleActions={handleActions} 
        handleNextClick={handleNextClick}
        handleChange={handleChange}
        handleExitCreate={handleExitEdit}
        handleSubmit={handleSubmit}
        setFieldValue={setFieldValue}
        isRecipeVisible={true}
      />
      ) : stepTwo ? (
        <StepTwoComponent
          values={values}
          errors={errors}
          apiResponse={apiResponse}
          EquipmentOptions={EquipmentOptions}
          ProductOptions={ProductOptions}
          AMBROptions={AMBROptions}
          handleEquipmentChange={handleEquipmentChange}
          handleProductChange={handleProductChange}
          handleAMBRChange={handleAMBRChange}
          handleActions={handleActions}
          handleChange={handleChange}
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
