import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Form, Row } from "react-bootstrap";
import Select from "react-select";
import { UpdateControlTypes } from "../../Features/RecipeSlice";
import { useDispatch,useSelector } from "react-redux";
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
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
    // Add more options as needed
  ];
function DeatilView({BgColor,TagId}) {
console.log(TagId,"TagId");
  const [selectedControlTypes, setSelectedControlTypes] = useState({});
  const dispatch = useDispatch();
const selectedControlTypes1 = useSelector(state => state.RMS.RecipeTemplate.controlTypes);
//setSelectedControlTypes(selectedControlTypes1);
console.log(selectedControlTypes1,"Detail View control types");
  const renderControlTypeSelect = (params) => {
    const handleControlTypeChange = (selectedOption) => {
      setSelectedControlTypes(prevState => {
        const updatedState = {
          ...prevState,
          [TagId]: selectedOption,
        };
        // Check if the key already exists in the state
      if (prevState.hasOwnProperty(TagId)) {
        console.log('Key exists, updating value:', TagId);
      } else {
        console.log('Key does not exist, adding new key:', TagId);
      }
        console.log('Selected Control Types:', updatedState);
        dispatch(UpdateControlTypes(updatedState));
        return updatedState;
      });
    };
    console.log(selectedControlTypes1[TagId],"TagId Select")
    return (
      <Select
        options={controlOptions}
        value={selectedControlTypes1[TagId]}
        onChange={handleControlTypeChange}
        menuPortalTarget={document.body}
        styles={{ menuPortal: base => ({ ...base, zIndex: 9999 }) }}
      />
    );
  };
 
  useEffect(() => {
    if(selectedControlTypes1){
      setSelectedControlTypes(selectedControlTypes1);
      console.log("Found change in control type");
    }else{
      setSelectedControlTypes({});
    }
  } , [selectedControlTypes1]);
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
        <Form.Group as={Row} controlId="SamplingMethod">
          <Form.Label className="lblHdrclass required">Control Type</Form.Label>
          {renderControlTypeSelect({ id: '3' })}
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
 