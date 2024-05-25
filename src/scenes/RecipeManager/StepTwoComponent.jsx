import React from "react";
import { Form, Button, Row } from "react-bootstrap";
import { Box } from "@mui/material";
import Select from "react-select";
import swal from "sweetalert";
import colourStyles from "../../CustomComponents/ColourStyles"
import GeneralParamValueInput from "../../CustomComponents/GeneralParamValueInput"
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
  setFieldValue
}) => {
const formik = {
  values,
  errors,
  handleChange,
  handleSubmit,
  setFieldValue
};
const StepOneCreation = useSelector((state) => state.RMS.CreateSetone);
const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
console.log(JSON.stringify(ApiRecipeData),"ApiRecipeDataTwo");
return(
  <Box>
    <Box className="ScrollContainer">
      <Box
        display="grid"
        gridTemplateColumns="repeat(4, 1fr)"
        gap={2}
      >
        <Form.Group as={Row} controlId="RecipeName">
          <Form.Label className="lblHdrclass required">
            Recipe Name
          </Form.Label>

          <Form.Control
            style={{ marginLeft: "10px", width: "97%" }}
            type="text"
            name="RecipeName"
            placeholder="Enter Recipe Name"
            value={StepOneCreation.RecipeName}
            onChange={handleChange}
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
            value={StepOneCreation.Description}
            onChange={handleChange}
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
          <Form.Label className="lblHdrclass required">Equipment</Form.Label>

          <Select
            options={EquipmentOptions}
            value={StepOneCreation.Equipment}
            onChange={handleEquipmentChange}
            placeholder="Select Equipment"
            styles={colourStyles}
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
            value={StepOneCreation.Product}
            onChange={handleProductChange}
            placeholder="Select Product"
            styles={colourStyles}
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
      <GeneralParamValueInput apiResponse={ApiRecipeData} isReadOnly={true} Edit={true} formik={formik}/>
      <Button
        color="danger"
        variant="contained"
        style={{
          backgroundColor: "#70d8bd",
          width: "100px",
          float: "right",
          margin: "2px",
          marginRight: "7%",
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
          marginRight: "7%",
        }}
        onClick={() => {
          handleBackClick();
        }}
      >
        Back
      </Button>
    </Box>
  </Box>
);
}

export default StepTwoComponent;
