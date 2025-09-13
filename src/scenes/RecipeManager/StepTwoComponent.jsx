/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: This React component represents the second step of the recipe creation process. Users can review all entered fields, including recipe name, description, equipment, product details, and parameters. Depending on the context (review mode or regular editing), users can either approve the recipe, reject it with remarks, or simply save their changes. The component provides functionality for navigation between steps and includes validation for input fields where applicable.
*/


import React from "react";
import { Form, Button, Row } from "react-bootstrap";
import { Box, TextField } from "@mui/material";
import Select from "react-select";
import swal from "sweetalert";
import colourStyles from "../../CustomComponents/ColourStyles";
import GeneralParamValueInput from "../../CustomComponents/GeneralParamValueInput";
import { useSelector } from "react-redux";

const StepTwoComponent = ({
  values,
  errors,
  handleChange,
  handleEquipmentChange,
  handleProductChange,
  EquipmentOptions,
  ProductOptions,
  handleBackClick,
  apiResponse,
  handleSubmit,
  handleSaveRecipe,
  handleExitCreate,
  setFieldValue,
  editRecipeManager,
  StepOneCreation,
  Review,
}) => {
  const formik = {
    values,
    errors,
    handleChange,
    handleSubmit,
    setFieldValue,
  };

  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);

  const ReviewStatus = Review ? StepOneCreation?.Groups : ApiRecipeData;

  return (
    <Box>
      <Box className="ScrollContainer">
        <Box>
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
                value={StepOneCreation?.RecipeName}
                onChange={handleChange}
                readOnly
              />
              {errors?.RecipeName ? (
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
              <Form.Label className="lblHdrclass required">
                Description
              </Form.Label>

              <Form.Control
                style={{ marginLeft: "10px", width: "97%" }}
                width="90%"
                type="Description"
                name="Description"
                placeholder="Enter Description"
                value={StepOneCreation?.Description}
                onChange={handleChange}
                readOnly
              />
              {errors?.Description ? (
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
              <Form.Label className="lblHdrclass required">
                Equipment
              </Form.Label>

              <Select
                options={EquipmentOptions}
                value={StepOneCreation?.Equipment}
                onChange={handleEquipmentChange}
                placeholder="Select Equipment"
                styles={colourStyles}
                isDisabled
              />
              {errors?.Equipment ? (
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
                value={StepOneCreation?.Product}
                onChange={handleProductChange}
                placeholder="Select Product"
                styles={colourStyles}
                isDisabled
              />
              {errors?.Product ? (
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
          </Box>
          <Box margin="20px" border={Review ? "1px dotted" : ""}>
            <GeneralParamValueInput
              apiResponse={ReviewStatus}
              isReadOnly={true}
              Edit={true}
              formik={formik}
            />
          </Box>
        </Box>
        {Review ? (
          <>
            <Form.Group
              as={Row}
              controlId="RecipeName"
              style={{ marginLeft: "2%", width: "96%" }}
            >
              <Form.Label className="lblHdrclass required">Remarks</Form.Label>

              <TextField type="text" name="RecipeName" placeholder="Remarks" />
            </Form.Group>
            <Button
              color="primary"
              variant="contained"
              style={{
                backgroundColor: "red",
                width: "100px",
                float: "right",
                margin: "2px",
                marginRight: "1%",
              }}
              onClick={() => {
                handleExitCreate();
              }}
            >
              Back
            </Button>
            <Button
              color="danger"
              variant="contained"
              style={{
                backgroundColor: "#70d8bd",
                width: "100px",
                float: "right",
                margin: "2px",
                marginRight: "1%",
              }}
              onClick={() => {
                handleSaveRecipe();
              }}
            >
              Approve
            </Button>
            <Button
              color="primary"
              variant="contained"
              style={{
                backgroundColor: "red",
                width: "100px",
                float: "right",
                margin: "2px",
                marginRight: "1%",
              }}
              onClick={() => {
                handleBackClick();
              }}
            >
              Reject
            </Button>
          </>
        ) : (
          <>
            <Button
              color="danger"
              variant="contained"
              style={{
                backgroundColor: "#70d8bd",
                width: "100px",
                float: "right",
                margin: "2px",
                marginRight: "1%",
              }}
              onClick={() => {
                handleSaveRecipe();
              }}
            >
              Save
            </Button>
            <Button
              color="primary"
              variant="contained"
              style={{
                backgroundColor: "red",
                width: "100px",
                float: "right",
                margin: "2px",
                marginRight: "1%",
              }}
              onClick={() => {
                handleBackClick();
              }}
            >
              Back
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
};

export default StepTwoComponent;
