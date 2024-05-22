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


  const { values, handleBlur, handleChange, handleSubmit, errors, setFieldValue, isValidating, setSubmitting } = useFormik({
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

  const { recipeError, recipeData } = useApiPost("/Recipes/Save", values);
  const handleNextClick = () => {
    //handleSubmit();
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
  };

  const handleBackClick = () => {
    setStepOne(true);
    setStepTwo(false);
    // Other logic related to moving back to the previous step
  };

  const handleExitCreate = () => {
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
  const equipmentId = useSelector((state) => state.RMS.RecipeManager.equipment.value);
  const { error: ProductError, data: ProductData } = UseApi("Products", { equipmentId });
  console.log(ProductData, "Product data")
  console.log(equipmentId, "EquipmentId")
  console.log("Equipment", equipmentId)
  useEffect(() => {
    if (ProductData) {
      setProductData(ProductData);
    }
  }, [ProductData]);
  const ProductOptions = productData?.ObjectResult.map((item) => ({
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

  const TemplateOptions = TemplateData?.ObjectResult.map((item) => {
    console.log('Template item:', item.TemplateName);
    return {
      value: item.TemplateId,
      label: item.TemplateName,
    };
  });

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
    values.AMBR = selectedOption;
    dispatch({
      type: "RMS/UpdateAMBR",
      payload: selectedOption,
      target: "RecipeManager",
    });
    handleSubmit();
  };
  const  handleTemplateChange = (selectedOption) => {
    values.Template = selectedOption;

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
  const handleSaveRecipe = () => {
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
          handleExitCreate={handleExitCreate}
          handleSubmit={handleSubmit}
          setFieldValue={setFieldValue}
          isRecipeVisible={isRecipeVisible}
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

export default CreateRecipeForm;
