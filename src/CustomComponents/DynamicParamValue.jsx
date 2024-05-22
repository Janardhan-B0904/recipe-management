import React, { useState, useEffect } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import { AddRecipeManagerRowData, AddRecipeManagerparamValue } from "../Features/RecipeSlice";

const DynamicParamValue = ({ data, isReadOnly = false }) => {
  const [fieldValues, setFieldValues] = useState({});
  const [UpdateRecipeMangerRow ,SetUpdateRecipeMangerRow]= useState([]) 
  const fieldName = `paramValue_${data.TagAddress}`;
  const ApiRecipeData = useSelector((state) => state.RMS.RecipeManagerRowData);
  console.log(ApiRecipeData, "ApiRecipeData");
  const dispatch = useDispatch();
  useEffect(() => {
    if (!(fieldName in fieldValues)) {
      if (data.type === "text") {
        setFieldValues((prevValues) => ({
          ...prevValues,
          [fieldName]: data.ParamValue,
        }));
      } else {
        setFieldValues((prevValues) => ({
          ...prevValues,
          [fieldName]: { value: data.ParamValue, label: data.ParamValue },
        }));
      }
    }
  }, [data, fieldName, fieldValues]);

  const handleValueChange = (event) => {
    const { value } = event.target;
    setFieldValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
  
    const updatedRecipeData = Object.entries(ApiRecipeData).map(([groupName, rows]) => {
      const updatedRows = rows.map((row) => {
        if (row.TagAddress === data.TagAddress) {
          return {
            ...row,
            ParamValue:fieldValues
          };
        } else {
          return row;
        }
      });
      return [groupName, updatedRows];
    });
  
    const updatedRecipeDataObject = Object.fromEntries(updatedRecipeData);
    SetUpdateRecipeMangerRow(updatedRecipeDataObject)
  };
  console.log(JSON.stringify(UpdateRecipeMangerRow),"UpdateRecipeMangerRow");

  const handleSelectChange = (selectedOption) => {
    setFieldValues((prevValues) => ({
      ...prevValues,
      [fieldName]: selectedOption,
    }));

    const updatedRecipeData = Object.entries(ApiRecipeData).map(([groupName, rows]) => {
      const updatedRows = rows.map((row) => {
        if (row.TagAddress === data.TagAddress) {
          return {
            ...row,
            ParamValue: fieldValues
          };
        } else {
          return row;
        }
      });
      return [groupName, updatedRows];
    });
  
    const updatedRecipeDataObject = Object.fromEntries(updatedRecipeData);
    SetUpdateRecipeMangerRow(updatedRecipeDataObject)
   
    console.log(JSON.stringify(UpdateRecipeMangerRow),"UpdateRecipeMangerRow");
  };
useEffect(()=>{
  dispatch(AddRecipeManagerparamValue(UpdateRecipeMangerRow));
},[UpdateRecipeMangerRow.length!= 0])
  const renderField = () => {
    switch (data.type) {
      case "dropdown":
        return (
          <Form.Group as={Row} controlId={fieldName} key={fieldName}>
            <Form.Label className="lblHdrclass required">
              {data.name}
            </Form.Label>
            <Col>
              <Select
                options={data.options.map((option) => ({
                  value: option,
                  label: option,
                }))}
                isSearchable={true}
                placeholder="Select an option"
                isDisabled={isReadOnly}
                value={
                  fieldValues[fieldName] || {
                    value: data.ParamValue,
                    label: data.ParamValue,
                  }
                }
                onChange={handleSelectChange}
              />
              {!(fieldName in fieldValues) ? (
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
      case "text":
        return (
          <Form.Group as={Row} controlId={fieldName} key={fieldName}>
            <Form.Label className="lblHdrclass required">
              {data.name}
            </Form.Label>
            <Col>
              <Form.Control
                type="text"
                placeholder="Enter the value"
                value={fieldValues[fieldName] || data.ParamValue}
                onChange={handleValueChange}
                readOnly={isReadOnly}
              />
              {!(fieldName in fieldValues) ? (
                <div
                  style={{
                    color: "red",
                    paddingBottom: 10,
                    fontWeight: "500",
                  }}
                >
                  Field is required.
                </div>
              ) : parseInt(fieldValues[fieldName]) < data.values.Minimumvalue ||
                parseInt(fieldValues[fieldName]) > data.values.Maximumvalue ? (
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
      case "toggle":
        return (
          <Form.Group controlId={fieldName} key={fieldName}>
            <Form.Label>{data.name}</Form.Label>
            <div className="d-flex justify-content-between align-items-center">
              <span className="pr-3">{data.options[0]}</span>
              <Form.Check
                type="switch"
                id={fieldName}
                label=""
                isDisabled={isReadOnly}
                checked={fieldValues[fieldName]?.value === data.options[1]}
                onChange={() =>
                  setFieldValues((prevValues) => ({
                    ...prevValues,
                    [fieldName]: {
                      value:
                        prevValues[fieldName]?.value === data.options[0]
                          ? data.options[1]
                          : data.options[0],
                      label:
                        prevValues[fieldName]?.value === data.options[0]
                          ? data.options[1]
                          : data.options[0],
                    },
                  }))
                }
              />
              <span className="pl-2">{data.options[1]}</span>
            </div>
          </Form.Group>
        );
      default:
        return null;
    }
  };

  return renderField();
};

export default DynamicParamValue;
