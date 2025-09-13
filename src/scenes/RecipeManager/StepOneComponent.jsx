/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: This React component serves as the initial step for creating a recipe. Users can enter essential details such as recipe name, description, equipment, product information, template selection, associated master batch record (AMBR), and change control number (CC Number). It provides validation for input fields and allows seamless navigation to the next step or cancellation of the creation process.
*/


import React, { useEffect, useState } from "react";
import { Form, Button, Row } from "react-bootstrap";
import { Box } from "@mui/material";
import Select from "react-select";
import { useFormik } from "formik";
import useApiPut from "../../CustomComponents/UseApiPut";
import UseApi from "../../CustomComponents/UseApi";
import { useDispatch, useSelector } from "react-redux";
import {
  AddCreateSetone,
  AddRecipeManagerRowData,
  AddReviewData,
  ResetRecipeManagerRowData,
} from "../../Features/RecipeSlice";
import { RecipeManagerValidationSchema } from "./RecipeManagerValidationSchema";
import GeneralParamValueInput from "../../CustomComponents/GeneralParamValueInput";
import axios from "axios";



const StepOneComponent = ({
  handleNextClick,
  handleExitCreate,
  recipeData,
  editRecipeManager,
  edit,
}) => {
  const dispatch = useDispatch();
  const [ApiEditData, setApiEditData] = useState(null);
  // API calls
const EquipmentData = {
  ObjectResult: [
    { EquipmentId: 1, EquipmentName: 'Mixer' },
    { EquipmentId: 2, EquipmentName: 'Oven' },
    { EquipmentId: 3, EquipmentName: 'Blender' },
    { EquipmentId: 4, EquipmentName: 'Grill' },
    { EquipmentId: 5, EquipmentName: 'Stove' },
  ]
};

const EquipmentOptions =
  EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  })) || [];

const equipmentId = useSelector(
  (state) => state.RMS.RecipeManager.equipment.value
);



const ProductData = {
  ObjectResult: [
    { ProductId: 101, ProductName: 'Spaghetti' },
    { ProductId: 102, ProductName: 'Chicken' },
    { ProductId: 103, ProductName: 'Vegetables' },
    { ProductId: 104, ProductName: 'Beef' },
    { ProductId: 105, ProductName: 'Fish' },
  ]
};

const ProductOptions =
  ProductData?.ObjectResult.map((item) => ({
    value: item.ProductId,
    label: item.ProductName,
  })) || [];


  // const { error: AMBRError, data: AMBRData } = UseApi("AMBR");
  // const AMBROptions = AMBRData?.ObjectResult.map((item) => ({
  //   value:"1",
  //   label: "AMBr",
  // })) || [];
  const AMBROptions = [
    {
      value: "1",
      label: "AMBR",
    },
    {
      value: "2",
      label: "AMBR1",
    },
  ];

  const { error: TemplateError, data: TemplateData } = UseApi("Templates");
  const TemplateOptions =
  [
    {
      value: "1",
      label: "Templat1",
    },
    {
      value: "2",
      label: "Tempalte 2",
    },
  ];

  const { archiveRecipeError, archiveRecipeData } = useApiPut("ArchiveRecipe");

  const StepOneCreation = useSelector((state) => state.RMS.CreateSetone);

  const initialValues = {
    Product: null,
    Equipment: null,
    RecipeName: "",
    Description: "",
    Template: null,
    AMBR: null,
    CCNumber: "",
    isRecipeVisible: false,
  };

  const formik = useFormik({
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
  // updating the  values with  data getting from the parent component

  useEffect(()=>{
    formik.setValues({
      Product: editRecipeManager?.Product,
      Equipment: editRecipeManager?.Equipment,
      RecipeName: editRecipeManager?.RecipeName,
      Description: editRecipeManager?.Description,
      Template: editRecipeManager?.Template,
      AMBR: editRecipeManager?.AMBR,
      CCNumber: editRecipeManager?.CCNumber,
      isRecipeVisible: editRecipeManager?.isRecipeVisible,
    });
   

    setApiEditData(editRecipeManager?.Groups)
    // dispatch(AddRecipeManagerRowData(editRecipeManager?.Groups));
    formik.setFieldValue("isRecipeVisible", true);

  },[editRecipeManager,edit])
   // maintaing the state  between the step components
  useEffect(() => {
   
      formik.setValues({
        Template: StepOneCreation.Template,
        Description: StepOneCreation.Description,
        Equipment: StepOneCreation.Equipment,
        Product: StepOneCreation.Product,
        RecipeName: StepOneCreation.RecipeName,
        isRecipeVisible: StepOneCreation.isRecipeVisible,
        AMBR: StepOneCreation.AMBR,
        CCNumber: StepOneCreation.CCNumber,
      });
   
  }, [StepOneCreation, ]);

  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  
// api for the  GetTemplateForRecipe data based on the template value
 
  const { error: Templateerror, data: TemplateRowData } = UseApi(
    `Recipe/GetTemplateForRecipe/${formik?.values?.Template?.value}`
  );
  const ApiResponse = TemplateRowData?.ObjectResult;

  
  const TemplateonChange=(selectedOption) => {
    formik.setFieldValue("Template", selectedOption);
    formik.setFieldValue("isRecipeVisible", true);
    dispatch(AddRecipeManagerRowData(ApiResponse));
  }
 
//  useEffect(()=>{
//   dispatch(AddRecipeManagerRowData(ApiResponse));
//  },[formik?.values?.Template?.value])
 

  return (
    <Form onSubmit={formik.handleSubmit}>
      <Box className="ScrollContainer">
        <Box display="grid" gridTemplateColumns="repeat(4, 1fr)" gap={2}>
          <Form.Group as={Row} controlId="RecipeName">
            <Form.Label className="lblHdrclass required">
              Recipe Name
            </Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              type="text"
              name="RecipeName"
              placeholder="Enter Recipe Name"
              value={formik.values.RecipeName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              autoComplete="off"
            />
            {formik.errors.RecipeName && formik.touched.RecipeName && (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                {formik.errors.RecipeName}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Description">
            <Form.Label className="lblHdrclass required">
              Description
            </Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              type="text"
              name="Description"
              placeholder="Enter Description"
              value={formik.values.Description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              autoComplete="off"
            />
            {formik.errors.Description && formik.touched.Description && (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                {formik.errors.Description}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Equipment">
            <Form.Label className="lblHdrclass required">Equipment</Form.Label>
            <Select
              options={EquipmentOptions}
              onChange={(selectedOption) => {
                formik.setFieldValue("Equipment", selectedOption);
              }}
              onBlur={() => formik.setFieldTouched("Equipment", true)}
              value={formik.values.Equipment}
              placeholder="Select Equipment"
            />
            {formik.errors.Equipment && formik.touched.Equipment && (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                {formik.errors.Equipment}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Product">
            <Form.Label className="lblHdrclass required">
              Product Name/Code
            </Form.Label>
            <Select
              options={ProductOptions}
              value={formik.values.Product}
              onChange={(selectedOption) => {
                formik.setFieldValue("Product", selectedOption);
              }}
              onBlur={() => formik.setFieldTouched("Product", true)}
              placeholder="Select Product"
            />
            {formik.errors.Product && formik.touched.Product && (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                {formik.errors.Product}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="Template">
            <Form.Label className="lblHdrclass required">
              Recipe Template
            </Form.Label>
            <Select
              options={TemplateOptions}
              value={formik.values.Template}
              onChange={(selectedOption) => TemplateonChange(selectedOption)}
              onBlur={() => formik.setFieldTouched("Template", true)}
              placeholder="Select Template"
            />
            {formik.errors.Template && formik.touched.Template && (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                {formik.errors.Template}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="AMBR">
            <Form.Label className="lblHdrclass required">
              Associated Master Batch Record
            </Form.Label>
            <Select
              options={AMBROptions}
              value={formik.values.AMBR}
              onChange={(selectedOption) => {
                formik.setFieldValue("AMBR", selectedOption);
              }}
              onBlur={() => formik.setFieldTouched("AMBR", true)}
              placeholder="Select AMBR"
            />
            {formik.errors.AMBR && formik.touched.AMBR && (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                {formik.errors.AMBR}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="CCNumber">
            <Form.Label className="lblHdrclass required">
              Change Control No
            </Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              name="CCNumber"
              placeholder="Enter Change Control Number"
              autoComplete="off"
              value={formik.values.CCNumber}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.errors.CCNumber && formik.touched.CCNumber && (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                {formik.errors.CCNumber}
              </div>
            )}
          </Form.Group>
        </Box>

        <Box margin="20px">
          {formik.values.isRecipeVisible && (
            <GeneralParamValueInput apiResponse={ApiRecipeData} />
          )}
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
};

export default StepOneComponent;
