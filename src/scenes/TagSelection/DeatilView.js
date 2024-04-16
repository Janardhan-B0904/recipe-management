import { Box } from "@mui/material";
import React from "react";
import { Form, Row } from "react-bootstrap";
import Select from "react-select";
const colourStyles = {
    option: (styles, { data, isDisabled, isFocused, isSelected }) => {
      // const color = chroma(data.color);
      return {
        ...styles,
        backgroundColor: isFocused ? "#0096fb" : null,
        color: isFocused ? "#fff" : null,
      };
    },
  };
function DeatilView({BgColor}) {
  return (
    <Box backgroundColor={BgColor} border="1px solid white " padding="20px"  borderRadius="15px">
      <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
        <Form.Group as={Row} controlId="SamplingMethod">
          <Form.Label className="lblHdrclass required">Tag Name</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            placeholder="Tag Name"
          />
        </Form.Group>
        <Form.Group as={Row} controlId="SamplingMethod">
          <Form.Label className="lblHdrclass required">Tag Address</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            placeholder="Tag Address"
          />
        </Form.Group>
      </Box>

      <Box display="flex" alignItems="baseline" gap={5}  marginLeft="2%">
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Description
            </Form.Label>

            <Form.Control
              type="text"
              name="MaterialName"
              autoComplete="off"
              maxLength={30}
              placeholder="Description"
            />
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
              <Form.Label className="lblHdrclass required">
                Input Type
              </Form.Label>

              <Select
                // options={this.state.SamMethodOptions}
                // onChange={this.SamplingMethodhandleChange}
                placeholder="Input Type"
                styles={colourStyles}
                // defaultValue={this.state.SamMethodOptions[0]}
                //isDisabled
              />
            </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Minimum value
            </Form.Label>
            
            <Form.Control
              type="text"
              name="MaterialName"
              autoComplete="off"
              maxLength={30}
              placeholder="Minimum value"
            />
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Maximmum value
            </Form.Label>
            
            <Form.Control
              type="text"
              name="MaterialName"
              autoComplete="off"
              maxLength={30}
              placeholder="Maximmum value"
            />
          </Form.Group>
       
      </Box>
    </Box>
  );
}

export default DeatilView;
