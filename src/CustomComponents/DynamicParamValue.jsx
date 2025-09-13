/* 
* Author: Janardhan B
* Date: 19-06-2024
* Description : this is the reusable componet based the control type rendering the input fileds
  

*/
import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import Switch from '@mui/material/Switch';
import {
  AddRecipeManagerRowData,
  UpdateDynamicerrors,
} from "../Features/RecipeSlice";

// Functional component to handle dynamic parameter values
const DynamicParamValue = ({ data, group, isReadOnly = false }) => {

  // Function to get property value based on property name
  // This is a reusable component. We call this component in two cases: one for creation and the other for editing.
  //thie method is calling in the case of Edit the Recipe  For creation, the property values are received as an array of objects. This function helps to find a specific property value.
  const getPropertyValue = (propertyName) => {
    if (Array.isArray(data?.Properties)) {
      const property = data.Properties.find(
        (prop) => prop.PropertyName === propertyName
      );
      return property ? property.PropertyValue : "";
    }
    return "";
  };

  // Options for the dropdown select, filtering out any numeric strings
  const options = data?.Options
    .filter(item => typeof item.Text === 'string' && !/^\d+$/.test(item.Text)) // Filter out items where Text is a numeric string
    .map(item => ({
      label: item.Text,
      value: item.Value,
    }));

  // Get minimum and maximum values for the text input
  const minValue =
    data?.Properties["Minimum Value"] || getPropertyValue("Minimum Value");

  const maxValue =
    data?.Properties["Maximum Value"] || getPropertyValue("Maximum Value");

  // Initial dropdown value
  const initialDropdownValue = typeof data?.ParamValue === "string"
    ? options.find(option => option.value === data?.ParamValue)
    : data?.ParamValue;

  // State variables for different types of input values and error messages
  const [integerValue, setIntegerValue] = useState(initialDropdownValue);
  const [numericalValue, setNumericalValue] = useState(
    data.ParamValue || data?.ParamValue
  );
  const [booleanValue, setBooleanValue] = useState(data.ParamValue === "1");
  const [errorMessage, setErrorMessage] = useState("");

  // Redux hooks to access and update state
  const apiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  const dispatch = useDispatch();

  // Effect to handle initial dropdown and checkbox values
  useEffect(() => {
    if (Array.isArray(data.options)) {
      const initialDropdownValue =
        data.options.find((option) => option === data.ParamValue) || null;
      setIntegerValue(
        initialDropdownValue
          ? { value: initialDropdownValue, label: initialDropdownValue }
          : null
      );
    }

    setBooleanValue(data.ParamValue === "1");
  }, [data.options, data.ParamValue]);

  // Handle dropdown value change
  const handleIntegerValueChange = (selectedOption) => {
    setIntegerValue(selectedOption);
    updateApiRecipeData(selectedOption ? selectedOption : null);
    const error = !selectedOption ? "Errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  };

  // Handle numerical input value change
  const handleNumericalChange = (e) => {
    const { value } = e.target;

    // Validate numeric input
    if (/[^0-9.]/.test(value)) {
      setErrorMessage("Only numeric values are allowed.");
    } else if ((value.match(/\./g) || []).length > 1) {
      setErrorMessage("Only one decimal point is allowed.");
    } else {
      setErrorMessage("");
    }

    // Clean and update the numerical value
    const numericValue = value.replace(/[^0-9.]/g, "");
    setNumericalValue(numericValue);
    updateApiRecipeData(numericValue);
    const error = !numericalValue ? "Errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  };

  // Handle boolean (toggle switch) value change
  const handleBooleanChange = (e) => {
    const newValue = e.target.checked ? "1" : "0";
    setBooleanValue(e.target.checked);
    updateApiRecipeData(newValue);
  };

  // Update API recipe data with new values
  const updateApiRecipeData = (newValue) => {
    const updatedData = Object.entries(apiRecipeData).reduce(
      (acc, [groupName, params]) => {
        acc[groupName] = params.map((param) => {
          if (param.TagAddress === data.TagAddress) {
            return {
              ...param,
              ParamValue: newValue,
            };
          }
          return param;
        });
        return acc;
      },
      {}
    );

    dispatch(AddRecipeManagerRowData(updatedData));
  };

  // Effect to handle dropdown validation
  useEffect(() => {
    const error = !integerValue ? "Errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  }, [integerValue]);

  // Effect to handle numerical input validation
  useEffect(() => {
    const error = !numericalValue ? "Errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  }, [numericalValue]);

  // Render dropdown field
  const renderDropdownField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">{data.name}</Form.Label>
      <Col>
        <Select
          options={options}
          isSearchable
          placeholder="Select an option"
          isDisabled={isReadOnly}
          value={integerValue}
          onChange={handleIntegerValueChange}
        />
        {!integerValue ? (
          <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
            Field is required.
          </div>
        ) : null}
      </Col>
    </Form.Group>
  );

  // Render numerical input field
  const renderNumericalField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">{data.name}</Form.Label>
      <Col>
        <Form.Control
          type="text"
          placeholder="Enter the value"
          value={numericalValue}
          onChange={handleNumericalChange}
          readOnly={isReadOnly}
        />
        {!numericalValue ? (
          <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
            Field is required.
          </div>
        ) : parseFloat(numericalValue) < minValue || parseFloat(numericalValue) > maxValue ? (
          <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
            Value is out of bounds.
          </div>
        ) : null}
        {errorMessage && (
          <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
            {errorMessage}
          </div>
        )}
        <Row>
          <Col>
            <Form.Text className="text-muted">
              Minimum Value: {minValue}
            </Form.Text>
          </Col>
          <Col>
            <Form.Text className="text-muted">
              Maximum Value: {maxValue}
            </Form.Text>
          </Col>
        </Row>
      </Col>
    </Form.Group>
  );

  // Render toggle switch field (replaces checkbox)
  const renderBooleanField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">{data.name}</Form.Label>
      <Col>
        <Switch
          checked={booleanValue}
          onChange={handleBooleanChange}
          disabled={isReadOnly}
        />
      </Col>
    </Form.Group>
  );

  return (
    <>
      {data.ControlTypeName === "Integer Dropdown" && renderDropdownField()}
      {data.ControlTypeName === "Numerical Input" && renderNumericalField()}
      {data.ControlTypeName === "Boolean" && renderBooleanField()}
    </>
  );
};

export default DynamicParamValue;
