import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import {
  AddRecipeManagerRowData,
  UpdateDynamicerrors,
} from "../Features/RecipeSlice";

const DynamicParamValue = ({ data, group, isReadOnly = false }) => {
  const getPropertyValue = (propertyName) => {
    if (Array.isArray(data?.Properties)) {
      const property = data.Properties.find(
        (prop) => prop.PropertyName === propertyName
      );
      return property ? property.PropertyValue : "";
    }
    return "";
  };
  const options = data?.Options.map((item) => ({
    label: item.Text,
    value: item.Value,
  }));
  console.log(JSON.stringify(data?.Options), "data?.Options");
  const Minvalue =
    data?.Properties["Minimum Value"] || getPropertyValue("Minimum Value");

  const Maxvalue =
    data?.Properties["Maximum Value"] || getPropertyValue("Maximum Value");
  console.log(Maxvalue, Minvalue, "maxminvaleuesd");
  console.log(JSON.stringify(data), "Data123456");

  const Dropdownvalue =
    typeof data?.ParamValue === "string"
      ? options[data?.ParamValue]
      : data?.ParamValue;
  const [dropdownValue, setDropdownValue] = useState(Dropdownvalue);
  const [textValue, setTextValue] = useState(
    data.ParamValue || data?.ParamValue
  );
  const [checkboxValue, setCheckboxValue] = useState(data.ParamValue === "1");
  const [errorMessage, setErrorMessage] = useState("");
  const [errorMessage1, setErrorMessage1] = useState("");
  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  const dispatch = useDispatch();

  useEffect(() => {
    if (Array.isArray(data.options)) {
      const initialDropdownValue =
        data.options.find((option) => option === data.ParamValue) || null;
      setDropdownValue(
        initialDropdownValue
          ? { value: initialDropdownValue, label: initialDropdownValue }
          : null
      );
    }

    setCheckboxValue(data.ParamValue === "1");
  }, [data.options, data.ParamValue]);

  const handleDropdownChange = (selectedOption) => {
    setDropdownValue(selectedOption);
    console.log(dropdownValue, textValue, checkboxValue);
    updateApiRecipeData(selectedOption ? selectedOption : null);
    const error = !dropdownValue ? "errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  };
  console.log(dropdownValue, textValue, checkboxValue);
  const handleTextChange = (e) => {
    const { value } = e.target;

    // Check for non-numeric characters excluding the decimal point
    if (/[^0-9.]/.test(value)) {
      setErrorMessage("Only numeric values are allowed.");
    } else if ((value.match(/\./g) || []).length > 1) {
      // Check if there is more than one decimal point
      setErrorMessage("Only one decimal point is allowed.");
    } else {
      setErrorMessage("");
    }

    // Clean the numeric value to allow numbers and a single decimal point
    const numericValue = value.replace(/[^0-9.]/g, "");

    // Update the state and API with the cleaned numeric value
    setTextValue(numericValue);
    updateApiRecipeData(numericValue);
    const error = !textValue ? "errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  };

  const handleCheckboxChange = (e) => {
    const newValue = e.target.checked ? "1" : "0";
    setCheckboxValue(e.target.checked);
    updateApiRecipeData(newValue);
  };

  const updateApiRecipeData = (newValue) => {
    const updatedData = Object.entries(ApiRecipeData).reduce(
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

    console.log(JSON.stringify(updatedData), "updatedDatarecipe data");
    dispatch(AddRecipeManagerRowData(updatedData));
  };

  useEffect(() => {
    const error = !dropdownValue ? "errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  }, [dropdownValue, data?.ControlTypeName === "Integer Dropdown"]);

  useEffect(() => {
    const error = !textValue ? "errors in Dynamic values" : "";
    dispatch(UpdateDynamicerrors(error));
  }, [textValue, data?.ControlTypeName === "Numerical Input"]);

  const renderDropdownField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">{data.name}</Form.Label>
      <Col>
        <Select
          options={options}
          isSearchable
          placeholder="Select an option"
          isDisabled={isReadOnly}
          value={dropdownValue}
          onChange={handleDropdownChange}
        />

        {!dropdownValue ? (
          <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
            Field is required.
          </div>
        ) : null}
      </Col>
    </Form.Group>
  );

  const renderTextField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">{data.name}</Form.Label>
      <Col>
        <Form.Control
          type="text"
          placeholder="Enter the value"
          value={textValue}
          onChange={handleTextChange}
          readOnly={isReadOnly}
        />
        {!textValue ? (
          <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
            Field is required.
          </div>
        ) : parseFloat(textValue) < Minvalue ||
          parseFloat(textValue) > Maxvalue ? (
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
              Minimum Value: {Minvalue}
            </Form.Text>
          </Col>
          <Col>
            <Form.Text className="text-muted">
              Maximum Value: {Maxvalue}
            </Form.Text>
          </Col>
        </Row>
      </Col>
    </Form.Group>
  );

  const renderCheckboxField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">{data.name}</Form.Label>
      <Col>
        <Form.Check
          type="checkbox"
          label="Check "
          checked={checkboxValue}
          onChange={handleCheckboxChange}
          disabled={isReadOnly}
        />
      </Col>
    </Form.Group>
  );

  return (
    <>
      {data.ControlTypeName === "Integer Dropdown" && renderDropdownField()}
      {data.ControlTypeName === "Numerical Input" && renderTextField()}
      {data.ControlTypeName === "Boolean" && renderCheckboxField()}
    </>
  );
};

export default DynamicParamValue;
