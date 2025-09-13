/* 
* Author: Janardhan B
* Date: 19-06-2024
* Description :user can view the properties of the each tag
  

*/

import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Form, Row } from "react-bootstrap";
import Select from "react-select";
import {
  AddPropertyRowData,
  AddSelectedRowProperties,
  UpdateControlTypes,
} from "../../Features/RecipeSlice";
import { useDispatch, useSelector } from "react-redux";
import UseApi from "../../CustomComponents/UseApi";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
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

function DeatilView({ field,BgColor, TagId, data, Review,ChangeBackGroungColor }) {
  console.log(field, "dataProp");
  const SelectedRowProperties = useSelector(
    (state) => state.RMS.SelectedRowProperties
  );
  const [ControlTypeValue, setControlTypeValue] = useState(
    data?.controlType?.value
  );
  const [selectedTagsData, setSelectedTagsData] = useState(
    SelectedRowProperties
  );
  const dispatch = useDispatch();

  const [values, setValues] = useState({
    controlType: [],
    UnitofMeasure: "",
    DecimalPlaces: "",
    Maximumvalue: "",
    MinimumValue: "",
    DropText: "",
    DropValue: "",
    TrueText: "",
    TrueValues: "",
    FalseText: "",
    FalseValues: "",
  });

  console.log(SelectedRowProperties, "SelectedRowProperties");
  const [errors, setErrors] = useState({});
  const [fields, setFields] = useState(field ||[{ DropText: '', Dropvalue: '' }] );
const [backgroundColor,SetbackgroundColor]=useState(BgColor)
  const handleAddField = () => {
    setFields([...fields, { DropText: "", Dropvalue: "" }]);
  };

  const handleRemoveField = (index) => {
    // Check if there is only one field remaining, if so, don't remove it
    if (fields.length === 1) {
      return;
    }
  
    // Update the fields state by removing the field at the specified index
    const newFields = fields.filter((_, i) => i !== index);
    setFields(newFields);
  
    // Assign the updated fields to updatedTagData
    const updatedTagData = newFields;
  
    // Check if all field values are not empty
    const areAllValuesNotEmpty = (data) => {
      return data.every(
        (field) => field.DropText.trim() !== "" && field.Dropvalue.trim() !== ""
      );
    };
  
    // Determine the color based on whether all field values are non-empty
    const color = areAllValuesNotEmpty(updatedTagData) ? "#70d8bd" : "#ff0000";
  
    // Update selectedTagsData with the updatedTagData and color
    const updatedPropertyData = selectedTagsData.map((tag) => {
      if (tag.TagId === TagId) {
        return {
          ...tag,
          fields: updatedTagData, // Include the updated fields
          colors: color,
        };
      } else {
        return tag;
      }
    });
  
    // Update the selectedTagsData state and dispatch the updated data
    setSelectedTagsData(updatedPropertyData);
    dispatch(AddPropertyRowData(updatedPropertyData));
    dispatch(AddSelectedRowProperties(updatedPropertyData));
  };
  

  const FiledhandleChange = (index, event) => {
    // Update the fields state with the new value
    const newFields = fields.map((field, i) => {
      if (i === index) {
        return { ...field, [event.target.name]: event.target.value };
      }
      return field;
    });
    setFields(newFields);

    // Check if all field values are not empty
    const areAllValuesNotEmpty = (data) => {
      return data.every(
        (field) => field.DropText.trim() !== "" && field.Dropvalue.trim() !== ""
      );
    };

    // Determine the color based on whether all field values are non-empty
    const color = areAllValuesNotEmpty(newFields) ? "#70d8bd" : "#ff0000";
    
    // Update selectedTagsData with the updated fields and color
    const updatedPropertyData = selectedTagsData.map((tag) => {
      if (tag.TagId === TagId) {
        return {
          ...tag,
          fields: newFields, // Include the updated fields
          colors: color,
        };
      } else {
        return tag;
      }
    });

    // Update the selectedTagsData state and dispatch the updated data
    setSelectedTagsData(updatedPropertyData);
    dispatch(AddPropertyRowData(updatedPropertyData));
    dispatch(AddSelectedRowProperties(updatedPropertyData));
    // SetbackgroundColor(color)
    console.log(updatedPropertyData, "updatedPropertyData");
  };

  const ValidateTemplateName = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z\s]+([-_0-9a-zA-Z\s]+)*[-_0-9a-zA-Z\s]$/;
    if (!values.TemplateName) {
      errorMsg = "Please enter Template Name.";
    } else if (!textpattern.test(values.TemplateName)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };

  const ValidateCcno = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z0-9\s/_-]+$/;
    if (!values.Ccno) {
      errorMsg = "Please enter Change Control Number.";
    } else if (!textpattern.test(values.Ccno)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };

  const ValidateSource = () => {
    let errorMsg = "";
    if (values.Source.length === 0) {
      errorMsg = "Please select Source.";
    }
    return errorMsg;
  };

  const ValidateEquipment = () => {
    let errorMsg = "";
    if (values.equipments.length === 0) {
      errorMsg = "Please select Equipment.";
    }
    return errorMsg;
  };
  const ValidateUnitofMeasure = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z\s]+([-_0-9a-zA-Z\s]+)*[-_0-9a-zA-Z\s]$/;
    if (!values.UnitofMeasure) {
      errorMsg = "Please enter Unit of Measure.";
    } else if (!textpattern.test(values.UnitofMeasure)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };

  const ValidateDecimalPlaces = () => {
    let errorMsg = "";
    const textpattern = /^[0-9]+$/;
  
    if (!values.DecimalPlaces) {
      errorMsg = "Please enter Decimal places.";
    } else if (!textpattern.test(values.DecimalPlaces)) {
      errorMsg = "Allow only numeric values for Decimal Places.";
    } else if (parseInt(values.DecimalPlaces, 10) < 0) {
      errorMsg = "Decimal places cannot be negative.";
    }
    return errorMsg;
  };
  const ValidateMaximumvalue = () => {
    let errorMsg = "";
    const textpattern = /^\d+(\.\d+)?$/;
  
    if (!values.Maximumvalue) {
      errorMsg = "Please enter Maximum value.";
    } else if (!textpattern.test(values.Maximumvalue)) {
      errorMsg = "Allow only numeric values for Maximum Value.";
    } else {
      const maxDecimals = (values.Maximumvalue.split('.')[1] || '').length;
      if (maxDecimals > parseInt(values.DecimalPlaces, 10)) {
        errorMsg = `Maximum value can have at most ${values.DecimalPlaces} decimal places.`;
      } else if (parseFloat(values.Maximumvalue) <= parseFloat(values.MinimumValue)) {
        errorMsg = "Maximum value must be greater than the Minimum value.";
      }
    }
    return errorMsg;
  };
  
  const ValidateMinimumValue = () => {
    let errorMsg = "";
    const textpattern = /^\d+(\.\d+)?$/;
  
    if (!values.MinimumValue) {
      errorMsg = "Please enter Minimum value.";
    } else if (!textpattern.test(values.MinimumValue)) {
      errorMsg = "Allow only numeric values for Minimum Value.";
    } else {
      const minDecimals = (values.MinimumValue.split('.')[1] || '').length;
      if (minDecimals > parseInt(values.DecimalPlaces, 10)) {
        errorMsg = `Minimum value can have at most ${values.DecimalPlaces} decimal places.`;
      } else if (parseFloat(values.MinimumValue) >= parseFloat(values.Maximumvalue)) {
        errorMsg = "Minimum value must be less than the Maximum value.";
      }
    }
    return errorMsg;
  };
  
  
  const ValidateDropText = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z\s]+([-_0-9a-zA-Z\s]+)*[-_0-9a-zA-Z\s]$/;
    if (!values.DropText) {
      errorMsg = "Please enter Drop text.";
    } else if (!textpattern.test(values.DropText)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };
  const ValidateDropValue = () => {
    let errorMsg = "";
    const textpattern = /^[0-9]([0-9\s-_]*[0-9])?$/;
    if (!values.DropValue) {
      errorMsg = "Please enter Drop value.";
    } else if (!textpattern.test(values.DropValue)) {
      errorMsg = "Allow only numbers.";
    }
    return errorMsg;
  };
  const ValidateTrueText = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z\s]+([-_0-9a-zA-Z\s]+)*[-_0-9a-zA-Z\s]$/;
    if (!values.TrueText) {
      errorMsg = "Please enter True Text.";
    } else if (!textpattern.test(values.TrueText)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };
  const ValidateTrueValues = () => {
    let errorMsg = "";
    const textpattern = /^[0-1]$/;
    if (!values.TrueValues) {
      errorMsg = "Please enter True value.";
    } else if (!textpattern.test(values.TrueValues)) {
      errorMsg = "Allow only numbers.";
    }
    return errorMsg;
  };
  const ValidateFalseText = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z\s]+([-_0-9a-zA-Z\s]+)*[-_0-9a-zA-Z\s]$/;
    if (!values.FalseText) {
      errorMsg = "Please enter False text.";
    } else if (!textpattern.test(values.FalseText)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };
  const ValidateFalseValues = () => {
    let errorMsg = "";
    const textpattern = /^[0-1]$/;
  
    if (!values.FalseValues && values.FalseValues !== 0) {
      errorMsg = "Please enter False text.";
    } else if (!textpattern.test(values.FalseValues)) {
      errorMsg = "Allow only numbers 0 or 1.";
    } else if (values.TrueValues == 1 && values.FalseValues != 0) {
      errorMsg = "When TrueValues is 1, FalseValues must be 0.";
    } else if (values.TrueValues == 0 && values.FalseValues != 1) {
      errorMsg = "When TrueValues is 0, FalseValues must be 1.";
    }
  
    return errorMsg;
  };
  

  const handleSourceValidate = (e) => {
    const { name } = e.target;
    let errorMsg = "";

    switch (name) {
      case "TemplateName":
        errorMsg = ValidateTemplateName();
        break;
      case "Source":
        errorMsg = ValidateSource();
        break;
      case "equipments":
        errorMsg = ValidateEquipment();
        break;
      case "Ccno":
        errorMsg = ValidateCcno();
        break;
      case "UnitofMeasure":
        errorMsg = ValidateUnitofMeasure();
        break;
      case "DecimalPlaces":
        errorMsg = ValidateDecimalPlaces();
        break;
      case "Maximumvalue":
        errorMsg = ValidateMaximumvalue();
        break;
      case "MinimumValue":
        errorMsg = ValidateMinimumValue();
        break;
      case "DropText":
        errorMsg = ValidateDropText();
        break;
      case "DropValue":
        errorMsg = ValidateDropValue();
        break;
      case "TrueText":
        errorMsg = ValidateTrueText();
        break;
      case "TrueValues":
        errorMsg = ValidateTrueValues();
        break;
      case "FalseText":
        errorMsg = ValidateFalseText();
        break;
      case "FalseValues":
        errorMsg = ValidateFalseValues();
        break;
      default:
        break;
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: errorMsg,
    }));
  };

  const DecimalValues = {
    UnitofMeasure: values.UnitofMeasure,
    DecimalPlaces: values.DecimalPlaces,
    Maximumvalue: values.Maximumvalue,
    MinimumValue: values.MinimumValue,
  };

  const IntegerValues = {
    DropText: values.DropText,
    DropValue: values.DropValue,
  };
  const areAllValuesNotEmpty = (obj) => {
    return Object.values(obj).every(
      (value) => value !== undefined && value !== null && value !== ""
    );
  };
  const BooleanValues = {
    TrueText: values.TrueText,
    TrueValues: values.TrueValues,
    FalseText: values.FalseText,
    FalseValues: values.FalseValues,
  };
  const PropertieshandleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value.replace(/  +/g, " "),
    }));

    let updatedTagData;

    if (ControlTypeValue === 1) {
      updatedTagData = DecimalValues;
    } else if (ControlTypeValue === 2) {
      updatedTagData = IntegerValues;
    } else if (ControlTypeValue === 3) {
      updatedTagData = BooleanValues;
    }

    if (updatedTagData) {
      const color = areAllValuesNotEmpty(updatedTagData)
        ? "#70d8bd"
        : "#ff0000";
      const PropertyData = selectedTagsData.map((tag) => {
        if (tag.TagId === TagId) {
          return {
            ...tag,
            ...updatedTagData,
            colors: color,
          };
        } else {
          return tag;
        }
      });

      // Update state
      setSelectedTagsData(PropertyData);

      // Dispatch action with the updated data
      dispatch(AddSelectedRowProperties(PropertyData));
      // SetbackgroundColor(color)
      // Log the updated data if needed
      console.log(PropertyData, "Updated selectedTagsData");
     
    }


  };

  // Sample helper function to check if all values are not empty

  const ConstValidateData = areAllValuesNotEmpty(selectedTagsData);
  // const ControlTypeValue = data?.controlType?.value;
  console.log(JSON.stringify(selectedTagsData), "Updated selectedTagsData");

  // const { error: Controlerror, data: ControlData } = UseApi("ControlTypes");
  // const ControlOptions = ControlData?.ObjectResult?.map((item) => ({
  //   value: item.ControlTypeId,
  //   label: item.ControlTypeName,
  // }));
  const ControlData = {
    ObjectResult: [
      { ControlTypeId: 1, ControlTypeName: "Control Type Alpha" },
      { ControlTypeId:2, ControlTypeName: "Control Type Beta" },
      { ControlTypeId: 3, ControlTypeName: "Control Type Gamma" },
     
    ],
  };
  
  // Create control options
  const ControlOptions = ControlData.ObjectResult.map((item) => ({
    value: item.ControlTypeId,
    label: item.ControlTypeName,
  }));
  const handleControlTypeChange = (selectedOption) => {
    setValues((prevValues) => ({
      ...prevValues,
      controlType: selectedOption,
      DecimalPlaces: "",
        UnitofMeasure:"",
        Maximumvalue: "",
        MinimumValue: "",
        DropText: "",
        DropValue: "",
        TrueText: "",
        TrueValues: "",
        FalseText: "",
        FalseValues: "",
      
    }));

    setControlTypeValue(selectedOption.value);

    let updatedTagData;

    if (selectedOption.value === 1) {
      updatedTagData = DecimalValues;
    } else if (selectedOption.value === 2) {
      updatedTagData = IntegerValues;
    } else if (selectedOption.value === 3) {
      updatedTagData = BooleanValues;
    }

    const updatedData = selectedTagsData.map((row) => {
      if (row.TagId === TagId) {
        return {
          ...row,
          controlType: selectedOption,
          ...updatedTagData,
        };
      }
      return row;
    });

    setSelectedTagsData(updatedData);
    console.log(updatedData, "Updated selectedTagsData");
  };

  console.log(TagId, "ControlTypeValue");
  useEffect(() => {
    setValues((prevValues) => ({
      ...prevValues,
      DecimalPlaces: data?.DecimalPlaces,
      UnitofMeasure: data?.UnitofMeasure,
      Maximumvalue: data?.Maximumvalue,
      MinimumValue: data?.MinimumValue,
      DropText: data?.DropText,
      DropValue: data?.DropValue,
      TrueText: data?.TrueText,
      TrueValues: data?.TrueValues,
      FalseText: data?.FalseText,
      FalseValues: data?.FalseValues,
    }));
  }, []);
  console.log(SelectedRowProperties, "SelectedRowProperties");
  return (
    <Box
      backgroundColor={backgroundColor}
      border="1px solid white "
      padding="20px"
      borderRadius="15px"
    >
      <Box
        display="grid"
        gridTemplateColumns="repeat(4, 1fr)"
        alignItems="baseline"
        gap={5}
        marginLeft="2%"
      >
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
            readOnly
          />
        </Form.Group>

        <Form.Group as={Row}>
          <Form.Label className="lblHdrclass required">Control Type</Form.Label>
          <Select
            options={ControlOptions}
            onChange={handleControlTypeChange}
            defaultValue={data?.controlType}
            placeholder="Select Source"
            styles={colourStyles}
            isDisabled={Review}
          />
        </Form.Group>
      </Box>
      {ControlTypeValue && (
        <>
          {ControlTypeValue === 1 ? (
            <Box
              display="grid"
              gridTemplateColumns="repeat(4, 1fr)"
              gap={5}
              marginLeft="1%"
            >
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
              <Form.Group as={Row}>
                <Form.Label className="lblHdrclass required">
                  Unit of Measure
                </Form.Label>
                <Form.Control
                  style={{ marginLeft: "10px" }}
                  type="text"
                  name="UnitofMeasure"
                  placeholder="Enter Unit of Measure"
                  value={values.UnitofMeasure}
                  autoComplete="off"
                  onChange={PropertieshandleChange}
                  onKeyUp={handleSourceValidate}
                  maxLength={30}
                  disabled={Review}
                  readOnly={Review}
                />
                {errors.UnitofMeasure && (
                  <div
                    style={{
                      color: "red",
                      paddingBottom: 10,
                      fontWeight: "500",
                    }}
                  >
                    {errors.UnitofMeasure}
                  </div>
                )}
              </Form.Group>
              <Form.Group as={Row}>
                <Form.Label className="lblHdrclass required">
                  Number of Decimal Places
                </Form.Label>
                <Form.Control
                  style={{ marginLeft: "10px" }}
                  type="number"
                  name="DecimalPlaces"
                  placeholder="Select Number of Decimal Places"
                  value={values.DecimalPlaces}
                  autoComplete="off"
                  onChange={PropertieshandleChange}
                  onKeyUp={handleSourceValidate}
                  disabled={Review}
                  min={0}
                  max={30}
                />
                {errors.DecimalPlaces && (
                  <div
                    style={{
                      color: "red",
                      paddingBottom: 10,
                      fontWeight: "500",
                    }}
                  >
                    {errors.DecimalPlaces}
                  </div>
                )}
              </Form.Group>
              <Form.Group as={Row}>
                <Form.Label className="lblHdrclass required">
                  Minimum Value
                </Form.Label>
                <Form.Control
                  style={{ marginLeft: "10px" }}
                  type="text"
                  name="MinimumValue"
                  placeholder="Enter Minimum Value"
                  value={values.MinimumValue}
                  autoComplete="off"
                  onChange={PropertieshandleChange}
                  onKeyUp={handleSourceValidate}
                  maxLength={30}
                  disabled={Review}
                />
                {errors.MinimumValue && (
                  <div
                    style={{
                      color: "red",
                      paddingBottom: 10,
                      fontWeight: "500",
                    }}
                  >
                    {errors.MinimumValue}
                  </div>
                )}
              </Form.Group>
              <Form.Group as={Row}>
                <Form.Label className="lblHdrclass required">
                  Maximum Value
                </Form.Label>
                <Form.Control
                  style={{ marginLeft: "10px" }}
                  type="text"
                  name="Maximumvalue"
                  placeholder="Enter Maximum Value"
                  value={values.Maximumvalue}
                  autoComplete="off"
                  onChange={PropertieshandleChange}
                  onKeyUp={handleSourceValidate}
                  maxLength={30}
                  disabled={Review}
                />
                {errors.Maximumvalue && (
                  <div
                    style={{
                      color: "red",
                      paddingBottom: 10,
                      fontWeight: "500",
                    }}
                  >
                    {errors.Maximumvalue}
                  </div>
                )}
              </Form.Group>
            </Box>
          ) : (
            <>
              {ControlTypeValue === 2 ? (
                <div>
                  {fields.map((field, index) => (
                    <Box
                    display="grid"
                    gridTemplateColumns="repeat(4, 1fr)"
                    gap={5}
                    marginLeft="1%"
                      key={index}
                    >
                      <Form.Group as={Row}>
                        <Form.Label className="lblHdrclass required">
                          Text
                        </Form.Label>
                        <Form.Control
                          style={{ marginLeft: "10px" }}
                          type="text"
                          name="DropText"
                          placeholder="Enter your description"
                          value={field.DropText}
                          autoComplete="off"
                          onChange={(event) => FiledhandleChange(index, event)}
                          maxLength={30}
                          disabled={Review}
                        />
                      </Form.Group>
                      <Form.Group as={Row}>
                        <Form.Label className="lblHdrclass required">
                          Value
                        </Form.Label>
                        <Form.Control
                          style={{ marginLeft: "10px" }}
                          type="text"
                          name="Dropvalue"
                          placeholder="Enter your Value"
                          value={field.Dropvalue}
                          autoComplete="off"
                          onChange={(event) => FiledhandleChange(index, event)}
                          maxLength={30}
                          disabled={Review}
                        />
                      </Form.Group>
                      <Box
                        display="flex"
                        justifyContent="end"
                        gap={2}
                        marginRight="10px"
                        marginTop="35px"
                      >
                        <AddCircleIcon
                          style={{ color: "green" }}
                          onClick={handleAddField}
                        />
                        <DeleteIcon
                          style={{ color: "red" }}
                          onClick={() => handleRemoveField(index)}
                        />
                      </Box>
                    </Box>
                  ))}
                </div>
              ) : (
                <Box
                  display="grid"
                  gridTemplateColumns="repeat(4, 1fr)"
                  gap={5}
                  marginLeft="1%"
                >
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      True Text
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="TrueText"
                      placeholder="Enter your description"
                      value={values.TrueText}
                      autoComplete="off"
                      onChange={PropertieshandleChange}
                      onKeyUp={handleSourceValidate}
                      maxLength={30}
                      readOnly={Review}
                      disabled={Review}
                    />
                    {errors.TrueText && (
                      <div
                        style={{
                          color: "red",
                          paddingBottom: 10,
                          fontWeight: "500",
                        }}
                      >
                        {errors.TrueText}
                      </div>
                    )}
                  </Form.Group>{" "}
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Value
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="TrueValues"
                      placeholder="Enter your Value"
                      value={values.TrueValues}
                      autoComplete="off"
                      onChange={PropertieshandleChange}
                      onKeyUp={handleSourceValidate}
                      maxLength={30}
                      disabled={Review}
                    />
                    {errors.TrueValues && (
                      <div
                        style={{
                          color: "red",
                          paddingBottom: 10,
                          fontWeight: "500",
                        }}
                      >
                        {errors.TrueValues}
                      </div>
                    )}
                  </Form.Group>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      False Text
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="FalseText"
                      placeholder="Enter your description"
                      value={values.FalseText}
                      autoComplete="off"
                      onChange={PropertieshandleChange}
                      onKeyUp={handleSourceValidate}
                      maxLength={30}
                      disabled={Review}
                    />
                    {errors.FalseText && (
                      <div
                        style={{
                          color: "red",
                          paddingBottom: 10,
                          fontWeight: "500",
                        }}
                      >
                        {errors.FalseText}
                      </div>
                    )}
                  </Form.Group>{" "}
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Value
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px" }}
                      type="text"
                      name="FalseValues"
                      placeholder="Enter your Value"
                      value={values.FalseValues}
                      autoComplete="off"
                      onChange={PropertieshandleChange}
                      onKeyUp={handleSourceValidate}
                      maxLength={30}
                      disabled={Review}
                    />
                    {errors.FalseValues && (
                      <div
                        style={{
                          color: "red",
                          paddingBottom: 10,
                          fontWeight: "500",
                        }}
                      >
                        {errors.FalseValues}
                      </div>
                    )}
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
