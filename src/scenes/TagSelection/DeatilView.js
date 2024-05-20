import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Form, Row } from "react-bootstrap";
import Select from "react-select";
import { UpdateControlTypes } from "../../Features/RecipeSlice";
import { useDispatch, useSelector } from "react-redux";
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


function DeatilView({ BgColor, TagId, data }) {
  console.log(data, "dataProp");
  const [selectedControlTypes, setSelectedControlTypes] = useState({});
  const dispatch = useDispatch();
  const selectedControlTypes1 = useSelector(
    (state) => state.RMS.RecipeTemplate.controlTypes
  );


  useEffect(() => {
    if (selectedControlTypes1) {
      setSelectedControlTypes(selectedControlTypes1);
      console.log("Found change in control type");
    } else {
      setSelectedControlTypes({});
    }
  }, [selectedControlTypes1]);
  return (
    <Box
      backgroundColor={BgColor}
      border="1px solid white "
      padding="20px"
      borderRadius="15px"
    >
      
      <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
        <Form.Group as={Row} controlId="SamplingMethod">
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
        <Form.Group as={Row} controlId="SamplingMethod">
          <Form.Label className="lblHdrclass required">Tag Address</Form.Label>

          <Form.Control
            type="text"
            name="MaterialName"
            autoComplete="off"
            maxLength={30}
            placeholder="Tag Address"
            value={data?.TagAddress}
          />
        </Form.Group>
        <Form.Group as={Row} controlId="SamplingMethod">
          <Form.Label className="lblHdrclass required">Control Type</Form.Label>
          <Select defaultValue={data?.controlType} />
        </Form.Group>
      </Box>
      {data?.controlType?.value && (
        <>
          {data?.controlType.value === 1 ? (
            <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
              {/* <Form.Group as={Row} controlId="SamplingMethod">
                <Form.Label className="lblHdrclass required">
                  Description
                </Form.Label>

                <Form.Control
                  type="text"
                  name="MaterialName"
                  autoComplete="off"
                  maxLength={30}
                  placeholder="Description"
                  value={data?.values?.Description}
                />
              </Form.Group> */}
              <Form.Group as={Row} controlId="SamplingMethod">
                <Form.Label className="lblHdrclass required">
                  Unit of measure
                </Form.Label>

                <Form.Control
                  type="text"
                  name="MaterialName"
                  autoComplete="off"
                  maxLength={30}
                  value={data?.UnitofMeasure}
                />
              </Form.Group>
              <Form.Group as={Row} controlId="SamplingMethod">
                <Form.Label className="lblHdrclass required">
               Decimal Places
                </Form.Label>

                <Form.Control
                  type="text"
                  name="MaterialName"
                  autoComplete="off"
                  maxLength={30}
                  value={data?.DecimalPlaces}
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
                  value={data?.MinimumValue}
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
                  value={data?.Maximumvalue}
                />
              </Form.Group>
            </Box>
          ) : (
            <>
              {data?.controlType?.value === 2 ? (
                <Box
                  display="flex"
                  alignItems="baseline"
                  gap={5}
                  marginLeft="2%"
                >
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      TexT
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="MaterialName"
                      autoComplete="off"
                      maxLength={30}
                      placeholder="Description"
                      value={data?.DropText}
                    />
                  </Form.Group>
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      Value
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="MaterialName"
                      autoComplete="off"
                      maxLength={30}
                      value={data?.DropValue}
                    />
                  </Form.Group>
                </Box>
              ) : (
                <Box
                  display="flex"
                  alignItems="baseline"
                  gap={5}
                  marginLeft="2%"
                >
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      True Text
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="MaterialName"
                      autoComplete="off"
                      maxLength={30}
                      placeholder="Minimum value"
                      value={data?.TrueText}
                    />
                  </Form.Group>
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      True Value
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="MaterialName"
                      autoComplete="off"
                      maxLength={30}
                      placeholder="Maximmum value"
                      value={data?.TrueValues}
                    />
                  </Form.Group>
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      False Text
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="MaterialName"
                      autoComplete="off"
                      maxLength={30}
                      placeholder="Minimum value"
                      value={data?.FalseText}
                    />
                  </Form.Group>
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      False Value
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="MaterialName"
                      autoComplete="off"
                      maxLength={30}
                      value={data?.FalseValues}
                    />
                  </Form.Group>
                </Box>
              )}
            </>
          )}
        </>
      )}
    </Box>
  );
}

export default DeatilView;
