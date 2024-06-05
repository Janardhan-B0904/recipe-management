import { Box } from "@mui/material";
import React from "react";
import { Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import DynamicParamValue from "./DynamicParamValue";

function ParamValueInput({ BgColor, data, isReadOnly,formik }) {
  console.log(data);

  return (
    <Box
      backgroundColor={BgColor}
      border="1px solid white "
      padding="20px"
      borderRadius="15px"
    >
      <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
        <Form.Group as={Row} controlId="TagName">
          <Form.Label className="lblHdrclass required">Tag Name</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            value={data?.TagName}
            placeholder="Tag Name"
            readOnly
          />
        </Form.Group>
        <Form.Group as={Row} controlId="Tag Address">
          <Form.Label className="lblHdrclass required">Tag Address</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            placeholder="Tag Address"
            value={data?.TagAddress}
            readOnly
          />
        </Form.Group>
        <DynamicParamValue data={data} isReadOnly={isReadOnly} />
      </Box>

      <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
        <Form.Group as={Row} controlId="Description">
          <Form.Label className="lblHdrclass required">Description</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            placeholder="Description"
            value={data?.values?.Description}
            readOnly
          />
        </Form.Group>
        <Form.Group as={Row} controlId="UnitOfMeasure">
          <Form.Label className="lblHdrclass required">Unit of measure</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            value={data?.values?.UnitofMeasure}
            readOnly
          />
        </Form.Group>
        <Form.Group as={Row} controlId="UnitOfMeasure">
          <Form.Label className="lblHdrclass required">ParamValue</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            value={data?.ParamValue}
            readOnly
          />
        </Form.Group>
      </Box>
    </Box>
  );
}

export default ParamValueInput;
