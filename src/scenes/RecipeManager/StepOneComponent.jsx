import React from "react";
import { Form, Button, Row } from "react-bootstrap";
import { Box } from "@mui/material";
import Select from "react-select";
import colourStyles from "../../CustomComponents/ColourStyles"
import GeneralParamValueInput from "../../CustomComponents/GeneralParamValueInput"
import { Formik, useFormikContext } from "formik";

const  StepOneComponent = ({
  values,
  errors,
  handleChange,
  handleEquipmentChange,
  handleProductChange,
  handleAMBRChange,
  handleTemplateChange,
  handleNextClick,
  handleExitCreate,
  EquipmentOptions,
  ProductOptions,
  AMBROptions,
  TemplateOptions,
  apiResponse,
  handleSubmit,
  setFieldValue,
  isRecipeVisible
}) => {
  const formik = {
    values,
    errors,
    handleChange,
    handleSubmit,
    setFieldValue
  };
  return (
    <Form onSubmit={Formik.handleSubmit}>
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
            />
            {errors.RecipeName ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.RecipeName}
              </div>
            ) : (
              ""
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="Description">
            <Form.Label className="lblHdrclass required">Description</Form.Label>

            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              width="90%"
              type="text"
              name="Description"
              placeholder="Enter Description"
              value={values.Description}
              onChange={handleChange}
            />
            {errors.Description ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Description}
              </div>
            ) : (
              ""
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="Equipment">
            <Form.Label className="lblHdrclass required">Equipment</Form.Label>
            <Select
              options={EquipmentOptions}
              value={values.Equipment}
              onChange={handleEquipmentChange}
              placeholder="Select Equipment"
              styles={colourStyles}
            />
            {errors.Equipment ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Equipment}
              </div>
            ) : (
              ""
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="Product">
            <Form.Label className="lblHdrclass required">
              Product Name/Code
            </Form.Label>

            <Select
              options={ProductOptions}
              value={values.Product}
              onChange={handleProductChange}
              placeholder="Select Product"
              styles={colourStyles}
            />
            {errors.Product ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Product}
              </div>
            ) : (
              ""
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="Template">
            <Form.Label className="lblHdrclass required">
              Recipe Template
            </Form.Label>

            <Select
              options={TemplateOptions}
              value={values.Template}
              onChange={handleTemplateChange}
              placeholder="Select Template"
              styles={colourStyles}
            />
            {errors.Template ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Template}
              </div>
            ) : (
              ""
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="AMBR">
            <Form.Label className="lblHdrclass required">
              Associated Master Batch Record
            </Form.Label>

            <Select
              options={AMBROptions}
              value={values.AMBR}
              onChange={handleAMBRChange}
              placeholder="Select AMBR"
              styles={colourStyles}
            />
            {errors.AMBR ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.AMBR}
              </div>
            ) : (
              ""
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
              styles={colourStyles}
              value={values.CCNumber}
              onChange={handleChange}
            />
            {errors.CCNumber ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.CCNumber}
              </div>
            ) : (
              ""
            )}
          </Form.Group>
        </Box>

        <Box margin="20px">
          {isRecipeVisible && (<GeneralParamValueInput apiResponse={apiResponse} formik={formik} />)}
        </Box>

        <Box
          display="flex"
          flexDirection="row-reverse"
          alignItems="baseline"
          justifyContent="space-between"
          gap={10}
        >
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
            onClick={() => {
              handleNextClick();
            }}
          >
            Next
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              handleExitCreate();
            }}
          >
            Exit
          </Button>

        </Box>
      </Box>
    </Form>
  );
}

export default StepOneComponent;
