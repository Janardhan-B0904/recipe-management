import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import { AddRecipeManagerRowData } from "../Features/RecipeSlice";

const DynamicParamValue = ({ data, group, isReadOnly = false }) => {
  const Maxvalue =
    data?.ControlTypeName === "Numerical Input"
      ? data?.Properties["Maximum Value"]
      : "20";
  const Minvalue =
    data?.ControlTypeName === "Numerical Input"
      ? data?.Properties["Minimum Value"]
      : "0";
      console.log(Maxvalue,Minvalue,"maxminvaleuesd");
  console.log(JSON.stringify(data), "Data123456");
  const [dropdownValue, setDropdownValue] = useState(null || data?.ParamValue);
  const [textValue, setTextValue] = useState(
    data.ParamValue || data?.ParamValue
  );
  const [checkboxValue, setCheckboxValue] = useState(data.ParamValue === "1");
  const [errorMessage, setErrorMessage] = useState('');
  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  const dispatch = useDispatch();
  console.log(data?.ParamValue, "data?.ParamValue");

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
    console.log(dropdownValue,textValue,checkboxValue);
    updateApiRecipeData(selectedOption ? selectedOption : null);
  };
  console.log(dropdownValue,textValue,checkboxValue);
  const handleTextChange = (e) => {
    const { value } = e.target;

    // Check for non-numeric characters
    if (/[^0-9]/.test(value)) {
      setErrorMessage('Only numeric values are allowed.');
    } else {
      setErrorMessage('');
    }

    // Clean the numeric value
    const numericValue = value.replace(/[^0-9]/g, '');

    // Update the state and API with the cleaned numeric value
    setTextValue(numericValue);
    updateApiRecipeData(numericValue);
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

  const renderDropdownField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">{data.name}</Form.Label>
      <Col>
        <Select
          options={
            Array.isArray(data.Options)
              ? data.Options.map((option) => ({
                  value: option.Value,
                  label: option.Text,
                }))
              : []
          }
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
        <Row>
          <Col>
            <Form.Text className="text-muted">
              Minimum Value: {Minvalue}
            </Form.Text>
          </Col>
          <Col>
            <Form.Text className="text-muted">
              Maximum Value:{Maxvalue}
            </Form.Text>
          </Col>
        </Row>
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
      ) : parseInt(textValue) <Maxvalue  || parseInt(textValue) >Minvalue  ? (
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
            Minimum Value: {Maxvalue}
          </Form.Text>
        </Col>
        <Col>
          <Form.Text className="text-muted">
            Maximum Value:{Minvalue} 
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
