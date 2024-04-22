// DetailView.js
import React from "react";
import { Box } from "@mui/material";
import { Form, Row } from "react-bootstrap";
import Select from "react-select";
import { useFormik } from "formik";
import UseApi from "../../CustomComponents/UseApi";
import { DetailValidation } from "./DetailValidation";

const colourStyles = {
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    return {
      ...styles,
      backgroundColor: isFocused ? "#0096fb" : null,
      color: isFocused ? "#fff" : null,
    };
  },
};

const DetailView = ({ initialValues, onSubmit, BgColor }) => {
  const { values, handleChange, handleSubmit ,errors} = useFormik({
    initialValues: initialValues,
    validationSchema: DetailValidation,
    onSubmit: onSubmit,
  });

  const { error: Controlerror, data: ControlData } = UseApi(
    "SourceMapping/ControlTypes"
  );

  const ControlOptions = ControlData?.ObjectResult?.map((item) => ({
    value: item.ControlTypeId,
    label: item.ControlTypeName,
  }));

  const handleInputChange = (selectedOption) => {
    const selectedValues = selectedOption.map(option => option.value); // Assuming selectedOption is an array of objects with 'value' property
    handleChange({ target: { name: "InputType", value: selectedValues } });
  };
  console.log(values,"initialValues");
  console.log(errors,"errors");
  return (
    <Box
      backgroundColor={BgColor}
      border="1px solid white"
      padding="20px"
      borderRadius="15px"
    >
      <Form onSubmit={onSubmit}>
        <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
          <Form.Group as={Row} controlId="TagName">
            <Form.Label className="lblHdrclass required">Tag Name</Form.Label>
            <Form.Control
              type="text"
              name="TagName"
              autoComplete="off"
              maxLength={30}
              placeholder="Tag Name"
              value={values.TagName}
              onChange={handleChange}
            />
              {errors.TagName ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.TagName}
                    </div>
                  ) : (
                    ""
                  )}
          </Form.Group>
          <Form.Group as={Row} controlId="TagAddress">
            <Form.Label className="lblHdrclass required">Tag Address</Form.Label>
            <Form.Control
              type="text"
              name="TagAddress"
              autoComplete="off"
              maxLength={30}
              placeholder="Tag Address"
              value={values.TagAddress}
              onChange={handleChange}
            />
              {errors.TagAddress ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.TagAddress}
                    </div>
                  ) : (
                    ""
                  )}
          </Form.Group>
        </Box>

        <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
          <Form.Group as={Row} controlId="Description">
            <Form.Label className="lblHdrclass required">Description</Form.Label>
            <Form.Control
              type="text"
              name="Description"
              autoComplete="off"
              maxLength={30}
              placeholder="Description"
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
          <Form.Group as={Row} controlId="InputType">
            <Form.Label className="lblHdrclass required">Input Type</Form.Label>
            <Select
              options={ControlOptions}
              onChange={handleInputChange}
              placeholder="Input Type"
              styles={colourStyles}
            />
             {errors.InputType ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.InputType}
                    </div>
                  ) : (
                    ""
                  )}
          </Form.Group>
          <Form.Group as={Row} controlId="Minimumvalue">
            <Form.Label className="lblHdrclass required">Minimum value</Form.Label>
            <Form.Control
              type="text"
              name="Minimumvalue"
              autoComplete="off"
              maxLength={30}
              placeholder="Minimum value"
              value={values.Minimumvalue}
              onChange={handleChange}
            />
             {errors.Minimumvalue ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Minimumvalue}
                    </div>
                  ) : (
                    ""
                  )}
          </Form.Group>
          <Form.Group as={Row} controlId="Miximumvalue">
            <Form.Label className="lblHdrclass required">Maximum value</Form.Label>
            <Form.Control
              type="text"
              name="Miximumvalue"
              autoComplete="off"
              maxLength={30}
              placeholder="Maximum value"
              value={values.Miximumvalue}
              onChange={handleChange}
            />
            {errors.Miximumvalue ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Miximumvalue   }
                    </div>
                  ) : (
                    ""
                  )}
          </Form.Group>
        </Box>
      </Form>
    </Box>
  );
};

export default DetailView;
