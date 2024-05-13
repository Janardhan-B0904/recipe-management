import React, { useState, useEffect } from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import Select from "react-select";

const DynamicParamValue = ({ data, isReadOnly = false, formik }) => {
  const renderField = () => {
    const field = data;

    const fieldName = `paramValue_${field.TagAddress}`;
     const handleValueChange = (event) => {
    //   const { value } = event.target;
    //   formik.setFieldValue(fieldName, value);
    //   console.log(formik?.values, "Formik Values");
     };
    
    //construct fieldName for each data object
    if (!(fieldName in formik.values)) {
      //add new fields to the values
      if (field.type == 'text'){
        formik.setFieldValue(fieldName, data.ParamValue);
      }
      else{
        console.log(data.ParamValue,"In setting");
        formik.setFieldValue(fieldName, { value: data.ParamValue, label: data.ParamValue });
      }
    }

    switch (field.type) {
      case 'dropdown':
        return (
          <Form.Group as={Row} controlId={fieldName} key={fieldName}>
            <Form.Label className="lblHdrclass required">{field.name}</Form.Label>
            <Col>
              <Select
                options={field.options.map(option => ({ value: option, label: option }))}
                isSearchable={true}
                placeholder="Select an option"
                isDisabled={isReadOnly}
                value={formik?.values[fieldName] || { value: data?.ParamValue, label: data?.ParamValue }}
                onChange={selectedOption => formik.setFieldValue(fieldName, selectedOption)}
              />
              {!(fieldName in formik.values) ? (
                <div
                  style={{
                    color: "red",
                    paddingBottom: 10,
                    fontWeight: "500",
                  }}
                >
                  Field is required.
                </div>
              ) : null}
              <Row>
                <Col>
                  <Form.Text className="text-muted">
                    Minimum Value: {field.values.Minimumvalue}
                  </Form.Text>
                </Col>
                <Col>
                  <Form.Text className="text-muted">
                    Maximum Value: {field.values.Maximumvalue}
                  </Form.Text>
                </Col>
              </Row>
            </Col>
          </Form.Group>
        );
      case 'text':
        return (
          <Form.Group as={Row} controlId={fieldName} key={fieldName}>
            <Form.Label className="lblHdrclass required">{field.name}</Form.Label>
            <Col>
              <Form.Control
                type="text"
                placeholder="Enter the value"
                value={formik?.values[fieldName] || data?.ParamValue}
                onChange={handleValueChange}
                readOnly={isReadOnly}
              />
              {!(fieldName in formik.values) ? (
                <div
                  style={{
                    color: "red",
                    paddingBottom: 10,
                    fontWeight: "500",
                  }}
                >
                  Field is required.
                </div>
              ) : (parseInt(formik.values[fieldName]) < data.values.Minimumvalue || parseInt(formik.values[fieldName]) > data.values.Maximumvalue) ? (
                <div
                  style={{
                    color: "red",
                    paddingBottom: 10,
                    fontWeight: "500",
                  }}
                >
                  Value is out of bounds.
                </div>
              ) : null}
              <Row>
                <Col>
                  <Form.Text className="text-muted">
                    Minimum Value: {field.values.Minimumvalue}
                  </Form.Text>
                </Col>
                <Col>
                  <Form.Text className="text-muted">
                    Maximum Value: {field.values.Maximumvalue}
                  </Form.Text>
                </Col>
              </Row>
            </Col>
          </Form.Group>
        );
      case 'toggle':
        return (
          <Form.Group controlId={fieldName} key={fieldName}>
            <Form.Label>{field.name}</Form.Label>
            <div className="d-flex justify-content-between align-items-center">
              <span className="pr-3">{field.options[0]}</span>
              <Form.Check
                type="switch"
                id={fieldName}
                label=""
                className="pt-1"
                isDisabled={isReadOnly}
                checked={field.ParamValue === field.options[0] ? false : true}
              />
              <span className="pl-2">{field.options[1]}</span>
            </div>
          </Form.Group>
        );
      default:
        return null;
    }
  };

  return renderField();
}

export default DynamicParamValue;
