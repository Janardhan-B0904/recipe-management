import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import { AddRecipeManagerRowData } from "../Features/RecipeSlice";

const EditDynamicParamValue = ({ data, group, isReadOnly = false }) => {
  

  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  const dispatch = useDispatch();

  
 

 

  const renderDropdownField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">
        {data.name}
      </Form.Label>
      <Col>
        <Select
          options={Array.isArray(data.options) ? data.options.map((option) => ({
            value: option,
            label: option,
          })) : []}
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
              Minimum Value: {data.values.Minimumvalue}
            </Form.Text>
          </Col>
          <Col>
            <Form.Text className="text-muted">
              Maximum Value: {data.values.Maximumvalue}
            </Form.Text>
          </Col>
        </Row>
      </Col>
    </Form.Group>
  );

  const renderTextField = () => (
    <Form.Group as={Row} controlId={data.name}>
      <Form.Label className="lblHdrclass required">
        {data.name}
      </Form.Label>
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
        ) : parseInt(textValue) < data.values.Minimumvalue || parseInt(textValue) > data.values.Maximumvalue ? (
          <div style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}>
            Value is out of bounds.
          </div>
        ) : null}
        <Row>
          <Col>
            <Form.Text className="text-muted">
              Minimum Value: {data.values.Minimumvalue}
            </Form.Text>
          </Col>
          <Col>
            <Form.Text className="text-muted">
              Maximum Value: {data.values.Maximumvalue}
            </Form.Text>
          </Col>
        </Row>
      </Col>
    </Form.Group>
  );

  return (
    <>
      {data.type === "dropdown" && renderDropdownField()}
      {data.type === "text" && renderTextField()}
    </>
  );
};

export default EditDynamicParamValue;
