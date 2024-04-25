import React, { useState, useEffect } from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import Select from "react-select";

function DynamicParamValue(data) {
  const renderField = () => {
    const field = data.field;
    console.log(data.field, "Option");
    switch (field.type) {
      case 'dropdown':
        return (
          <Form.Group as={Row} controlId={field.name} key={field.name}>
            <Form.Label className="lblHdrclass required">{field.name}</Form.Label>
            <Col>
              <Select
                options={data.field.options.map(option => ({ value: option, label: option }))}
                isSearchable={true}
                placeholder="Select an option"
              />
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
          <Form.Group as={Row} controlId={field.name} key={field.name}>
            <Form.Label className="lblHdrclass required">{field.name}</Form.Label>
            <Col>
              <Form.Control type="text"  placeholder="Enter the value"/>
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
          <Form.Group controlId={field.name}>
            <Form.Label>{field.name}</Form.Label>
            <div className="d-flex justify-content-between align-items-center">
              <span className="pr-3">{field.options[0]}</span>
              <Form.Check
                type="switch"
                id={field.name}
                label=""
                className="pt-1"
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
