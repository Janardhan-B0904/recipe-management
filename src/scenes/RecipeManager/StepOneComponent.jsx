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
      type: "checkbox",
      name: "PressureSensor",
      options: "",
      ParamValue: "1",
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
      ParamValue: "Medium",
      values: {
        Description: "Measure flow rate",
        UnitofMeasure: "L/min",
        Minimumvalue: "0",
        Maximumvalue: "10",
      },
    },
  ],
};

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
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments?sourceId=1");
  const EquipmentOptions =
    EquipmentData?.ObjectResult.map((item) => ({
      value: item.EquipmentId,
      label: item.EquipmentName,
    })) || [];

  const equipmentId = useSelector(
    (state) => state.RMS.RecipeManager.equipment.value
  );
  const { error: ProductError, data: ProductData } = UseApi("Products", {
    equipmentId,
  });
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
    TemplateData?.ObjectResult.map((item) => ({
      value: item.TemplateId,
      label: item.TemplateName,
    })) || [];

  const { archiveRecipeError, archiveRecipeData } = useApiPut("ArchiveRecipe");

  const StepOneCreation = useSelector((state) => state.RMS.CreateSetone);
  console.log(Object.keys(StepOneCreation).length, "StepOneCreation12123");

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
  console.log(JSON.stringify(editRecipeManager), "editRecipeManager");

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
    console.log(JSON.stringify(editRecipeManager?.Groups),"12345ApiResponseData");
    dispatch(AddRecipeManagerRowData(editRecipeManager?.Groups));
    formik.setFieldValue("isRecipeVisible", true);

  },[editRecipeManager,edit])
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

  console.log(
    formik?.values?.Template?.value,
    "formik?.values?.Template?.value"
  );
  const { error: Templateerror, data: TemplateRowData } = UseApi(
    `Recipe/GetTemplateForRecipe/${formik?.values?.Template?.value}`
  );
  const ApiResponse = TemplateRowData?.ObjectResult;

  console.log(JSON.stringify(ApiResponse, "ApiResponse1231"));
  console.log(JSON.stringify(ApiRecipeData, "ApiResponse1231"));

 const ApiResponseData = Object.keys(StepOneCreation).length === 0 ? ApiResponse : ApiRecipeData;
 
 console.log(JSON.stringify(JSON.stringify(ApiResponseData)),"12345ApiResponseData");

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
              onChange={(selectedOption) => {
                formik.setFieldValue("Template", selectedOption);
                formik.setFieldValue("isRecipeVisible", true);
                dispatch(AddRecipeManagerRowData(ApiResponse));
              }}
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
