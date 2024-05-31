import React, { useEffect } from "react";
import { Form, Button, Row } from "react-bootstrap";
import { Box } from "@mui/material";
import Select from "react-select";
import colourStyles from "../../CustomComponents/ColourStyles";
import GeneralParamValueInput from "../../CustomComponents/GeneralParamValueInput";
import { Formik, useFormik } from "formik";
import useApiPut from "../../CustomComponents/UseApiPut";
import UseApi from "../../CustomComponents/UseApi";
import { useDispatch, useSelector } from "react-redux";
import { AddCreateSetone, AddReviewData } from "../../Features/RecipeSlice";
import { RecipeManagerValidationSchema } from "./RecipeManagerValidationSchema";
import { object } from "yup";
const apiResponse ={"Group 1":[{"TagName":"Speed","TagAddress":"T001","type":"dropdown","name":"BlenderSpeed","options":["Low","Medium","High"],"ParamValue":"Medium","values":{"Description":"Measure speed","UnitofMeasure":"RPM","Minimumvalue":"100","Maximumvalue":"1000"}},{"TagName":"Temperature","TagAddress":"T002","type":"text","name":"TemperatureControl","options":"","ParamValue":"450","values":{"Description":"Measure temperature","UnitofMeasure":"°C","Minimumvalue":"0","Maximumvalue":"1000"}}],"Group 2":[{"TagName":"Pressure","TagAddress":"T003","type":"checkbox","name":"PressureSensor","options":"","ParamValue":"1","values":{"Description":"Measure pressure","UnitofMeasure":"psi","Minimumvalue":"0","Maximumvalue":"50"}},{"TagName":"Flow","TagAddress":"T004","type":"dropdown","name":"FlowRate","options":["Low","Medium","High"],"ParamValue":"Medium","values":{"Description":"Measure flow rate","UnitofMeasure":"L/min","Minimumvalue":"0","Maximumvalue":"10"}}]};
const StepOneComponent = ({ handleNextClick, handleExitCreate, recipeData, editRecipeManager ,edit}) => {
  const dispatch = useDispatch();

  // API calls
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments");
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  })) || [];

  const equipmentId = useSelector((state) => state.RMS.RecipeManager.equipment.value);
  const { error: ProductError, data: ProductData } = UseApi("Products", { equipmentId });
  const ProductOptions = ProductData?.ObjectResult.map((item) => ({
    value: item.ProductId,
    label: item.ProductName,
  })) || [];

  const { error: AMBRError, data: AMBRData } = UseApi("AMBR");
  const AMBROptions = AMBRData?.ObjectResult.map((item) => ({
    value: item.AMBRId,
    label: item.AMBRName,
  })) || [];

  const { error: TemplateError, data: TemplateData } = UseApi("Templates");
  const TemplateOptions = TemplateData?.ObjectResult.map((item) => ({
    value: item.TemplateId,
    label: item.TemplateName,
  })) || [];

  const { archiveRecipeError, archiveRecipeData } = useApiPut("ArchiveRecipe");

  
  const StepOneCreation = useSelector((state) => state.RMS.CreateSetone);
  console.log(Object.keys(StepOneCreation).length, "StepOneCreation12123");

  const initialValues = {
    Product:  [] ,
    Equipment:[],
    RecipeName: "",
    Description: "",
    Template: [],
    AMBR:  [],
    CCNumber: "",
    isRecipeVisible: false,

  };

  

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setFieldTouched,
    setValues,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: RecipeManagerValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      setSubmitting(true);
      handleNextClick();
      dispatch(AddCreateSetone(values));
      dispatch(AddReviewData(values));
      
      setSubmitting(false);

    },
  });
 
  useEffect(()=>{
    if(edit){
      setValues({
            Product: editRecipeManager?.Product   ,
            Equipment: editRecipeManager?.Equipment,
            RecipeName: editRecipeManager?.RecipeName ,
            Description: editRecipeManager?.Description ,
            Template: editRecipeManager?.Template ,
            AMBR: editRecipeManager?.AMBR ,
            CCNumber: editRecipeManager?.CCNumber ,
            isRecipeVisible: editRecipeManager?.isRecipeVisible ,
          });
    }else{
      setValues({
        Template:StepOneCreation.Template,
        Description:StepOneCreation. Description,
        Equipment:StepOneCreation.Equipment,
        Product:StepOneCreation.Product,
        RecipeName:StepOneCreation.RecipeName,
        isRecipeVisible:StepOneCreation.isRecipeVisible,
        AMBR:StepOneCreation.AMBR,
        CCNumber:StepOneCreation.CCNumber,
        });
    }
   

  },[StepOneCreation || editRecipeManager ])


 const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
 const ApiResponseData = Object.keys(StepOneCreation).length ==0 ? apiResponse :ApiRecipeData;
  return (
    <Form onSubmit={handleSubmit}>
      <Box className="ScrollContainer">
        <Box display="grid" gridTemplateColumns="repeat(4, 1fr)" gap={2}>
          <Form.Group as={Row} controlId="RecipeName">
            <Form.Label className="lblHdrclass required">Recipe Name</Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              type="text"
              name="RecipeName"
              placeholder="Enter Recipe Name"
              value={values.RecipeName}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
            />
            {errors.RecipeName && touched.RecipeName && (
              <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
                {errors.RecipeName}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Description">
            <Form.Label className="lblHdrclass required">Description</Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              type="text"
              name="Description"
              placeholder="Enter Description"
              value={values.Description}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="off"
            />
            {errors.Description && touched.Description && (
              <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
                {errors.Description}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Equipment">
            <Form.Label className="lblHdrclass required">Equipment</Form.Label>
            <Select
              options={EquipmentOptions}
              onChange={(selectedOption) => {
                setFieldValue("Equipment", selectedOption);
                setFieldTouched("Equipment", true, false); // false to avoid validating on touch
              }}
              value={values.Equipment}
              onBlur={handleBlur}
              placeholder="Select Equipment"
            />
            {errors.Equipment && touched.Equipment && (
              <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
                {errors.Equipment}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Product">
            <Form.Label className="lblHdrclass required">Product Name/Code</Form.Label>
            <Select
              options={ProductOptions}
              value={values.Product}
              onChange={(selectedOption) => {
                setFieldValue("Product", selectedOption);
                setFieldTouched("Product", true, false); // false to avoid validating on touch
              }}
              onBlur={handleBlur}
              placeholder="Select Product"
            />
            {errors.Product && touched.Product && (
              <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
                {errors.Product}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Template">
            <Form.Label className="lblHdrclass required">Recipe Template</Form.Label>
            <Select
              options={TemplateOptions}
              value={values.Template}
              onChange={(selectedOption) => {
                setFieldValue("Template", selectedOption);
                setFieldTouched("Template", true, false);
                setFieldValue("isRecipeVisible", true); // false to avoid validating on touch
              }}
              onBlur={handleBlur}
              placeholder="Select Template"
            />
            {errors.Template && touched.Template && (
              <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
                {errors.Template}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="AMBR">
            <Form.Label className="lblHdrclass required">Associated Master Batch Record</Form.Label>
            <Select
              options={AMBROptions}
              value={values.AMBR}
              onChange={(selectedOption) => {
                setFieldValue("AMBR", selectedOption);
                setFieldTouched("AMBR", true, false); // false to avoid validating on touch
              }}
              onBlur={handleBlur}
              placeholder="Select AMBR"
            />
            {errors.AMBR && touched.AMBR && (
              <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
                {errors.AMBR}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="CCNumber">
            <Form.Label className="lblHdrclass required">Change Control No</Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              name="CCNumber"
              placeholder="Enter Change Control Number"
              autoComplete="off"
              value={values.CCNumber}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.CCNumber && touched.CCNumber && (
              <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
                {errors.CCNumber}
              </div>
            )}
          </Form.Group>
        </Box>

        <Box margin="20px">
          {values.isRecipeVisible && <GeneralParamValueInput apiResponse={ApiResponseData} />}
        </Box>

        <Box alignItems="baseline" gap={10}>
          <Button
            color="secondary"
            variant="contained"
            style={{
              backgroundColor: "#70d8bd",
              width: "100px",
              float: "right",
              margin: "2px",
              marginRight: "7%",
            }}
            type="submit"
          >
            Next
          </Button>
          <Button
            variant="danger"
            style={{
              width: "100px",
              float: "right",
              margin: "2px",
            }}
            onClick={handleExitCreate}
          >
            Exit
          </Button>
        </Box>
      </Box>
    </Form>
  );
}

export default StepOneComponent;
