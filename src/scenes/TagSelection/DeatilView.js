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

const controlOptions = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
  // Add more options as needed
];
function DeatilView({ BgColor, TagId, data }) {
  console.log(data, "data");
  const [selectedControlTypes, setSelectedControlTypes] = useState({});
  const dispatch = useDispatch();
  const selectedControlTypes1 = useSelector(
    (state) => state.RMS.RecipeTemplate.controlTypes
  );
  const renderControlTypeSelect = (params) => {
    const handleControlTypeChange = (selectedOption) => {
      setSelectedControlTypes((prevState) => {
        const updatedState = {
          ...prevState,
          [TagId]: selectedOption,
        };
        if (prevState.hasOwnProperty(TagId)) {
          console.log("Key exists, updating value:", TagId);
        } else {
          console.log("Key does not exist, adding new key:", TagId);
        }
        console.log("Selected Control Types:", updatedState);
        dispatch(UpdateControlTypes(updatedState));
        return updatedState;
      });
    };
    console.log(selectedControlTypes1[TagId], "TagId Select");
    return (
      <Select
        options={controlOptions}
        value={selectedControlTypes1[TagId]}
        onChange={handleControlTypeChange}
        menuPortalTarget={document.body}
        styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
      />
    );
  };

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
      {data?.controlType.value && (
        <>
          {data?.controlType.value === 1 ? (
            <Box display="flex" alignItems="baseline" gap={5} marginLeft="2%">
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
                  value={data?.values?.Description}
                />
              </Form.Group>
              <Form.Group as={Row} controlId="SamplingMethod">
                <Form.Label className="lblHdrclass required">
                  Unit of measure
                </Form.Label>

                <Form.Control
                  type="text"
                  name="MaterialName"
                  autoComplete="off"
                  maxLength={30}
                  value={data?.values?.UnitofMeasure}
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
                  value={data?.values?.MinimumValue}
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
                  value={data?.values?.Maximumvalue}
                />
              </Form.Group>
            </Box>
          ) : (
            <>
              {data?.controlType.value === 2 ? (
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
                      value={data?.values?.DropText}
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
                      value={data?.values?.DropValue}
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
                      value={data?.values?.TrueText}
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
                      value={data?.values?.TrueValues}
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
                      value={data?.values?.FalseText}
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
                      value={data?.values?.FalseValues}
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
