/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: Handles the creation of a recipe template, including the following steps:
* - Source
* - Assign Controls
* - Validation
* - Group
* - Review
* - Save
*/



// Import necessary modules and components from Material-UI and other libraries
import { Box, FormControl, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";

import Header from "../../components/Header";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import React, { useEffect, useState } from "react";
import { Form, Row, Col, Button, ButtonToolbar } from "react-bootstrap";
import Select from "react-select";
import DeatilView from "./DeatilView";
import { makeStyles } from "@mui/styles";
import Modal from "react-bootstrap/Modal";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import swal from "sweetalert";
import { useDispatch, useSelector } from "react-redux";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import CloseIcon from "@mui/icons-material/Close";
import ViewCozyIcon from "@mui/icons-material/ViewCozy";
import Swal from "sweetalert2";
import {
  AddAddGroupCount,
  AddGroupingRowData,
  AddPropertyRowData,
  AddSelectedRowProperties,
  AddSoureceStepValues,
  AddTemplateNme,
  ResetAddRecipeTemplate,
  UpdateCCNumber,
  UpdateControlTypes,
  UpdateEquipment,
  UpdateSelectedTags,
  UpdateSource,
  UpdateValidationCount,
} from "../../Features/RecipeSlice";
import UseApi from "../../CustomComponents/UseApi";
import { TagSelectionValidationSchema } from "./TagSelectionValidationSchema";
import { useFormik } from "formik";

import useApiPost from "../../CustomComponents/UseApiPost";
import GroupRowDrag from "./GroupRowDrag";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";
import { Width } from "devextreme-react/cjs/chart";
import ReviewGrouping from "./ReviewGrouping";
import axios from "axios";
import { RecipeBaseUrl } from "../../RecipeApi/RecipeAPI";

// Define custom styles using makeStyles from Material-UI
const useStyles = makeStyles({
  completedIcon: {
    color: "green !important",
  },
});

// Define custom styles for the Select component
const colourStyles = {
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    return {
      ...styles,
      backgroundColor: isFocused ? "#0096fb" : "white",
      color: isFocused ? "#fff" : "black",
    };
  },
};

// Define the steps for the Stepper component
const steps = [
  "Source",
  "Assign Controls",
  "Validation",
  "Group",
  "Review",
  "Save",
];

// Define initial values for the form fields
const initialValues = {
  TemplateName: "",
  Source: [],
  equipments: [],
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
  DetailInputType: [],
  Ccno: "",
  isChecked: false,
  Description: "",
  AgreetoTerms: false,
};

const TagSelection = () => {
  // Use theme and custom tokens for styling
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Define various state variables
  const [ActiveStep, setActiveStep] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [GroupsearchTerm, setGroupsearchTerm] = useState("");

  const [isChecked, setIsChecked] = useState(false);
  const [GroupChecked, setGroupChecked] = useState(false);
  const [tagSelection, SettagSelction] = useState(false);
  const [tagAddButton, SettagAddButton] = useState(false);
  const [tagSource, SettagSource] = useState(true);
  const [AddGroup, setAddGroup] = useState(0);
  const classes = useStyles();
  const [selectedSource, setSelectedSource] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [TemplateShow, setTemplateShow] = useState(false);
  const [PropertiesShow, setPropertiesShow] = useState(false);
  const [sources, setSources] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [apiTagsList, setApiTagsList] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedTagsData, setSelectedTagsData] = useState([]);
  const [ControlTypeValue, setControlTypeValue] = useState(0);
  const [ControlProperties, setControlProperties] = useState(0);
  const [selectedControlTypes, setSelectedControlTypes] = useState({});
  const [AddPropeties, setAddPropeties] = useState("");
  const [RowPropetiesTagName, setRowPropetiesTagName] = useState("");
  const [RowPropetiesTagAddress, setRowPropetiesTagAddress] = useState("");
  const [GroupfilteredData, setGroupfilteredData] = useState("");
  const [SaveGroupfilteredData, setSaveGroupfilteredData] = useState(null);
  const [fields, setFields] = useState([{ DropText: "", Dropvalue: "" }]);
  const dispatch = useDispatch();
  // Setup formik for form handling and validation
  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    errors,
    touched,
    setFieldValue,
    setFieldTouched,
    setTouched,
    validateForm,
    setValues,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: TagSelectionValidationSchema,
    validateOnChange: false,
    onSubmit: (values) => {
      // Handle form submission
    },
  });

  // Handle adding a new field to the integer drop-down input
  // Function to handle adding a new field to the integer drop-down input
const handleAddField = () => {
  // Add a new field with default values to the fields array
  setFields([...fields, { DropText: "", Dropvalue: "" }]);
};

// Function to handle removing a field from the integer drop-down input
const handleRemoveField = (index) => {
  // Ensure at least one field remains
  if (fields.length === 1) {
    return;
  }

  // Remove the field at the specified index
  const newFields = fields.filter((_, i) => i !== index);
  setFields(newFields);

  // Update tag data with the new fields
  const updatedTagData = newFields;

  // Check if all field values are non-empty
  const areAllValuesNotEmpty = (data) => {
    return data.every(
      (field) => field.DropText.trim() !== "" && field.Dropvalue.trim() !== ""
    );
  };

  // Determine the color based on field values
  const color = areAllValuesNotEmpty(updatedTagData) ? "#70d8bd" : "#ff0000";

  // Update selectedTagsData with the updatedTagData and color
  const updatedPropertyData = selectedTagsData.map((tag) => {
    if (tag.TagId === AddPropeties) {
      return {
        ...tag,
        fields: updatedTagData, // Include the updated fields
        colors: color, // Set the tag's color
      };
    } else {
      return tag; // Otherwise, return the tag unchanged
    }
  });

  // Update the state with the new tags data and dispatch actions
  setSelectedTagsData(updatedPropertyData);
  dispatch(AddPropertyRowData(updatedPropertyData));
  dispatch(AddSelectedRowProperties(updatedPropertyData));
};

// Function to handle changes in the field values
const FiledhandleChange = (index, event) => {
  // Update the fields state with the new value from the event
  const newFields = fields.map((field, i) => {
    if (i === index) {
      return { ...field, [event.target.name]: event.target.value };
    }
    return field;
  });
  setFields(newFields);

  // Function to check if all field values are non-empty
  const areAllValuesNotEmpty = (data) => {
    return data.every(
      (field) => field.DropText.trim() !== "" && field.Dropvalue.trim() !== ""
    );
  };

  // Determine the color based on whether all field values are non-empty
  const color = areAllValuesNotEmpty(newFields) ? "#70d8bd" : "#ff0000";

  // Update selectedTagsData with the updated fields and color
  const updatedPropertyData = selectedTagsData.map((tag) => {
    if (tag.TagId === AddPropeties) {
      return {
        ...tag,
        fields: newFields, // Include the updated fields
        colors: color, // Set the tag's color
      };
    } else {
      return tag; // Otherwise, return the tag unchanged
    }
  });

  // Update the selectedTagsData state and dispatch the updated data
  setSelectedTagsData(updatedPropertyData);
  dispatch(AddPropertyRowData(updatedPropertyData));
  dispatch(AddSelectedRowProperties(updatedPropertyData));
};

// Function to handle form submission with validation
const handleSourceSubmit = (event) => {
  event.preventDefault();
  setPropertiesShow(false); // Hide properties section
  handleSubmit(); // Submit the form
  setTouched({
    TemplateName: true,
    equipments: true,
    Source: true,
    Ccno: true,
  });

  // Validate the form and proceed based on the result
  validateForm().then((errors) => {
    if (
      !errors.TemplateName &&
      !errors.Source &&
      !errors.equipments &&
      !errors.Ccno &&
      selectedTagsData.length !== 0
    ) {
      // No errors, proceed with the next step
      dispatch(AddTemplateNme(values.TemplateName));
      setActiveStep(1); // Move to the next step
      setTemplateShow(true); // Show the template section
    }
  });
  dispatch(AddSoureceStepValues(values));
};

// Assign values for numerical dropdown fields
const DecimalValues = {
  UnitofMeasure: values.UnitofMeasure,
  DecimalPlaces: values.DecimalPlaces,
  Maximumvalue: values.Maximumvalue,
  MinimumValue: values.MinimumValue,
};

// Assign values for integer dropdown fields
const IntegerValues = {
  DropText: values.DropText,
  DropValue: values.DropValue,
};

// Function to check if all values in an object are not empty
const areAllValuesNotEmpty = (obj) => {
  return Object.values(obj).every(
    (value) => value !== undefined && value !== null && value !== ""
  );
};

// Assign values for boolean dropdown fields
const BooleanValues = {
  TrueText: values.TrueText,
  TrueValues: values.TrueValues,
  FalseText: values.FalseText,
  FalseValues: values.FalseValues,
};

// Function to handle property changes dynamically
const PropertieshandleChange = (e) => {
  const { name, value } = e.target;

  // Update the form values managed by useFormik
  handleChange(e);

  // Clean the input value by removing extra spaces
  const cleanedValue = value.replace(/  +/g, " ");

  let updatedTagData;
  if (ControlTypeValue === 1) {
    updatedTagData = { ...DecimalValues, [name]: cleanedValue };
  } else if (ControlTypeValue === 2) {
    updatedTagData = { ...IntegerValues, [name]: cleanedValue };
  } else if (ControlTypeValue === 3) {
    updatedTagData = { ...BooleanValues, [name]: cleanedValue };
  }

  // Check if all values are set, then set color property to green else red
  if (updatedTagData) {
    const color = areAllValuesNotEmpty(updatedTagData) ? "#70d8bd" : "#ff0000";

    // Update selectedTagsData with the updated fields and color
    const PropertyData = selectedTagsData.map((tag) => {
      if (tag.TagId === AddPropeties) {
        return {
          ...tag,
          ...updatedTagData,
          colors: color, // Set the tag's color
        };
      } else {
        return tag; // Otherwise, return the tag unchanged
      }
    });

    // Update the state and dispatch actions
    setSelectedTagsData(PropertyData);
    dispatch(AddPropertyRowData(PropertyData));
    dispatch(AddSelectedRowProperties(PropertyData));
  }
};

// Validate if all values are not empty
const ConstValidateData = areAllValuesNotEmpty(selectedTagsData);

const [ValaidateRow, setValaidateRow] = useState(false);

// Check if any row has properties that are not set (red color) and update row validation state
useEffect(() => {
  const checkRedColor = selectedTagsData.some(
    (tag) => tag.colors === "#ff0000"
  );
  setValaidateRow(checkRedColor);
}, [selectedTagsData]);

// Selector to get the group row data from the store
const EditGroupingData = useSelector((state) => state.RMS.GroupRowData);

// Columns for the first table
const Tagcolumns = [
  { field: "TagId", headerName: "Tag Id", flex: 1, width: 100 },
  {
    field: "TagName",
    headerName: "Tag Name",
    flex: 1,
    cellClassName: "name-column--cell",
    width: 300,
  },
  { field: "TagAddress", headerName: "Tag Address", flex: 1, width: 200 },
  { field: "DataType", headerName: "Data Type", flex: 1, width: 100 },
  {
    field: "delete",
    headerName: "Delete",
    flex: 0.5,
    renderCell: (params) => (
      <DeleteForeverIcon
        style={{ cursor: "pointer", color: "red" }}
        onClick={() => handleDeleteRow(params.row.TagId)}
      />
    ),
  },
];

// Columns for the other tables with the extension of the control type
const columns = [
  { field: "TagId", headerName: "Tag Id", flex: 1, width: 100 },
  {
    field: "TagName",
    headerName: "Tag Name",
    flex: 1,
    width: 300,
    cellClassName: "name-column--cell",
  },
  { field: "TagAddress", headerName: "Tag Address", flex: 1, width: 200 },
  { field: "DataType", headerName: "Data Type", flex: 1, width: 100 },
];


// Function to get the row ID based on TagId
const getRowId = (row) => row.TagId;


  // Dragged data
// This retrieves the GroupRowData from the Redux state.
const GroupDragRowData = useSelector((state) => state.RMS.GroupRowData);

// Selected control types from state and update on change
// This selects the controlTypes from the Redux state and updates the local state whenever it changes.
const selectedControlTypes1 = useSelector(
  (state) => state.RMS.RecipeTemplate.controlTypes
);
useEffect(() => {
  setSelectedControlTypes(selectedControlTypes1);
}, [selectedControlTypes1]);

// API Calls
// Selected tags from state
// This retrieves the selectedTags from the Redux state.
const selectedTagsCheck = useSelector(
  (state) => state.RMS.RecipeTemplate.selectedTags
);

// Create a set of TagIds from selectedTagsCheck
// This creates a Set of TagIds from the selectedTagsCheck array for efficient lookup.
const selectedTagIds = new Set(selectedTagsCheck.map((tag) => tag.TagId));

// Tag data
// This fetches the tag data from the API based on the sourceId and equipmentId values.
const { error: Tagerror, data: TagData } = UseApi(
  `Tags?sourceId=${values?.Source?.value}&equipmentId=${values?.equipments?.value}`
);
const TagRowData =  [
  { id: 1, TagId: '1', TagName: 'Temperature', TagAddress: '0x001', DataType: 'float' },
  { id: 2, TagId: '2', TagName: 'Pressure', TagAddress: '0x002', DataType: 'int' },
  { id: 3, TagId: '3', TagName: 'Humidity', TagAddress: '0x003', DataType: 'float' },
  { id: 4, TagId: '4', TagName: 'Flow Rate', TagAddress: '0x004', DataType: 'float' },
  { id: 5, TagId: '5', TagName: 'Level', TagAddress: '0x005', DataType: 'int' },
  { id: 6, TagId: '6', TagName: 'Voltage', TagAddress: '0x006', DataType: 'float' },
  { id: 7, TagId: '7', TagName: 'Current', TagAddress: '0x007', DataType: 'float' },
  { id: 8, TagId: '8', TagName: 'Power', TagAddress: '0x008', DataType: 'float' },
  { id: 9, TagId: '9', TagName: 'Frequency', TagAddress: '0x009', DataType: 'int' },
  { id: 10, TagId: '10', TagName: 'Resistance', TagAddress: '0x00A', DataType: 'float' },
];

// Filter TagRowData based on selectedTagIds and searchTerm
// This filters the TagRowData to exclude selected tags and apply search criteria.
let filteredRows = [];
if (TagRowData) {
  filteredRows = TagRowData.filter((row) => !selectedTagIds.has(row.TagId));
  if (searchTerm) {
    filteredRows = filteredRows.filter(
      (row) =>
        row.TagName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.TagAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.TagId.toString().includes(searchTerm)
    );
  }
}

// // Source data
// // This fetches the source data from the API.
// const { error: Sourceerror, data: SourceData } = UseApi("Sources");
// const SourceOptions = SourceData?.ObjectResult.map((item) => ({
//   value: item.SourceId,
//   label: item.SourceName,
// }));

// // Equipment data
// // This fetches the equipment data from the API based on the sourceId.
// const { error: Equipmenterror, data: EquipmentData } = UseApi(
//   `Equipments?sourceId=${values?.Source?.value}`
// );
// const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
//   value: item.EquipmentId,
//   label: item.EquipmentName,
// }));

// Control type data
// This fetches the control type data from the API.
// const { error: Controlerror, data: ControlData } = UseApi("ControlTypes");
// const ControlOptions = ControlData?.ObjectResult?.map((item) => ({
//   value: item.ControlTypeId,
//   label: item.ControlTypeName,
// }));
// Mock source data response from the API
const SourceData = {
  ObjectResult: [
    { SourceId: "S-001", SourceName: "Source One" },
    { SourceId: "S-002", SourceName: "Source Two" },
    { SourceId: "S-003", SourceName: "Source Three" },
    { SourceId: "S-004", SourceName: "Source Four" },
    { SourceId: "S-005", SourceName: "Source Five" },
  ],
};

// Create source options
const SourceOptions = SourceData.ObjectResult.map((item) => ({
  value: item.SourceId,
  label: item.SourceName,
}));
// Mock equipment data response from the API
const EquipmentData = {
  ObjectResult: [
    { EquipmentId: "E-001", EquipmentName: "Equipment Alpha", SourceId: "S-001" },
    { EquipmentId: "E-002", EquipmentName: "Equipment Beta", SourceId: "S-001" },
    { EquipmentId: "E-003", EquipmentName: "Equipment Gamma", SourceId: "S-002" },
    { EquipmentId: "E-004", EquipmentName: "Equipment Delta", SourceId: "S-003" },
    { EquipmentId: "E-005", EquipmentName: "Equipment Epsilon", SourceId: "S-004" },
    { EquipmentId: "E-006", EquipmentName: "Equipment Zeta", SourceId: "S-005" },
  ],
};

// Create equipment options based on selected source
const selectedSourceId = "S-001"; // Example selected source ID
const EquipmentOptions = EquipmentData.ObjectResult
  .map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
// Mock control data response from the API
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

const { error: ControlPropertieserror, data: ControlPropertiesApi } = UseApi(`Template/GetControlTypePropertiesList?controlTypeId=${ControlProperties}`);
const ControlPropertiesData = ControlPropertiesApi?.ObjectResult;
useEffect(() => {
  if (Array.isArray(ControlPropertiesData) && ControlPropertiesData.length > 0) {
    let controltype = ControlPropertiesData[0]?.ControlTypeId;
    console.log(controltype,"controltype");
    setControlTypeValue(controltype);
  }
}, [ControlPropertiesData]);
// Render input fields based on control type and update values
// This renders the control type select dropdown and handles its change events.
const renderControlTypeSelect = (params) => {
  const handleControlTypeChange = (selectedOption) => {
    setControlProperties(selectedOption.value)
    setControlTypeValue(selectedOption.value);
    // setPropertiesShow(true);

    let updatedTagData = {};

    // Determine which set of values to apply based on selected control type
    // This updates the tag data based on the selected control type.
    if (selectedOption.value === 1) {
      updatedTagData = DecimalValues;
    } else if (selectedOption.value === 2) {
      updatedTagData = IntegerValues;
    } else if (selectedOption.value === 3) {
      updatedTagData = BooleanValues;
    }

    // Update selected tags data with new control type and corresponding values
    // This updates the selected tags data and Redux store with the new control type and values.
    const updatedData = selectedTagsData.map((row) => {
      if (row.TagId === params.row.TagId) {
        setAddPropeties(row.TagId);
        setRowPropetiesTagName(row.TagName);
        setRowPropetiesTagAddress(row.TagAddress);
        return {
          ...row,
          controlType: selectedOption,
          ...updatedTagData,
        };
      }
      return row;
    });

    // Update state and dispatch actions to update Redux store
    setSelectedTagsData(updatedData);
    dispatch(UpdateSelectedTags(updatedData));
    dispatch(AddSelectedRowProperties(updatedData));

    // Reset the values object
    // This resets the form values to their default state.
    setValues({
      Source: SoureceStepValues.Source,
      equipments: SoureceStepValues.equipments,
      TemplateName: values.TemplateName,
      UnitofMeasure: "",
      DecimalPlaces: "",
      Maximumvalue: "",
      MinimumValue: "",
      TrueText: "",
      TrueValues: "",
      FalseText: "",
      FalseValues: "",
    });

    // Clear fields for dropdown options
    // This resets the dropdown fields to their default state.
    setFields([{ DropText: "", Dropvalue: "" }]);
  };

  return (
    <Form.Group>
      <Select
        options={ControlOptions}
        onChange={handleControlTypeChange}
        value={params.row.controlType}
        isDisabled={ActiveStep === 3 || ActiveStep === 2}
        menuPortalTarget={document.body}
        styles={{
          menuPortal: (base) => ({ ...base, zIndex: 9999 }),
          control: (base, state) => ({
            ...base,
            backgroundColor: state.selectProps.menuIsOpen
              ? params.row.colors // Use row color when menu is open
              : null, // Use default background color when menu is closed
          }),
        }}
      />
    </Form.Group>
  );
};

// Columns for control assign table with select dropdown
// This defines the columns for the control assignment table, including the control type dropdown.
const controlColumns = [
  ...columns,
  {
    field: "controlType",
    headerName: "Control Type",
    flex: 1,
    renderCell: renderControlTypeSelect, // Renders control type select component
  },
];

// Handles onBlur event for a specific field
const handleBlurForSelect = (field) => () => {
  setFieldTouched(field, true); // Sets field as touched
};

// Handles onChange event for selecting a source
const handleSourceChange = (selectedOption) => {
  // Update source in form values
  setFieldValue("Source", selectedOption);
  setTouched({ ...touched, Source: true }); // Mark source field as touched
  SettagSource(false); // Resets tag source flag
  dispatch(UpdateSource(selectedOption)); // Dispatches action to update source
};

// Handles onChange event for selecting equipment
const handleEquipmentChange = (selectedOption) => {
  // Update equipment in form values
  setFieldValue("equipments", selectedOption);
  setTouched({ ...touched, equipments: true }); // Mark equipment field as touched
  dispatch({ type: "RMS/UpdateEquipment", payload: selectedOption, target: "RecipeTemplate" }); // Dispatches action to update equipment
  if (values.Source && values.Source.value) {
    SettagSelction(true); // Sets tag selection flag if source value exists
  }
};

// Handles checkbox change in list view
const ListCheckhandleChange = () => {
  setIsChecked(false); // Unchecks list checkbox
  setPropertiesShow(false); // Hides properties panel
  setSelectedTagsData(SelectedRowProperties); // Sets selected tags data
};

// Handles checkbox change in detail view
const CheckhandleChange = () => {
  setIsChecked(true); // Checks detail checkbox
  setControlTypeValue(1); // Sets control type value
  setPropertiesShow(false); // Hides properties panel
  dispatch(AddSelectedRowProperties(selectedTagsData)); // Dispatches action to add selected row properties
};

// Handles background color change
const ChangeBackGroungColor = () => {
  setSelectedTagsData(SelectedRowProperties); // Sets selected tags data
};

// Handles group checkbox change
const GroupCheckhandleChange = () => {
  setGroupChecked(!GroupChecked); // Toggles group checkbox
  setControlTypeValue(1); // Sets control type value
};

// Handles click on step navigation
const handleStepClick = (stepIndex) => {
  setActiveStep(stepIndex); // Sets active step
};

// Handles submission of selected tags from popup, removing duplicates
const handleSelectedTagsSubmit = () => {
  // Retrieves selected rows' data
  const selectedRowsData = selectedTags.map((id) =>
    TagRowData.find((row) => row.TagId === id)
  );

  // Combines and removes duplicate data based on TagId
  const combinedData = [...selectedTagsData, ...selectedRowsData];
  const uniqueData = Array.from(new Set(combinedData.map((row) => row.TagId)))
    .map((id) => combinedData.find((row) => row.TagId === id));

  // Updates state and dispatches actions
  setSelectedTagsData(uniqueData); // Updates selected tags data
  SettagSelction(false); // Resets tag selection flag
  dispatch(UpdateSelectedTags(uniqueData)); // Dispatches action to update selected tags
  dispatch(AddGroupingRowData(uniqueData)); // Dispatches action to add grouping row data
  SettagAddButton(true); // Sets tag add button flag
};

// Handles deletion of a row from selected tags
const handleDeleteRow = (tagId) => {
  const updatedData = selectedTagsData.filter((row) => row.TagId !== tagId); // Filters out deleted row
  setSelectedTagsData(updatedData); // Updates selected tags data
  dispatch(UpdateSelectedTags(updatedData)); // Dispatches action to update selected tags
};

// Handles row selection change in tag selection
const handleRowSelectionChange = (selectionModel, row) => {
  setSelectedTags(selectionModel); // Sets selected tags
};

// Handles click on a row in tag selection
const handleRowClick = (params) => {
  const rowData = params.row; // Retrieves row data
  // Sets values for input fields based on control type
  setValues({
    TemplateName: values.TemplateName,
    DecimalPlaces: rowData.DecimalPlaces,
    UnitofMeasure: rowData.UnitofMeasure,
    Maximumvalue: rowData.Maximumvalue,
    MinimumValue: rowData.MinimumValue,
    DropText: rowData.DropText,
    DropValue: rowData.DropValue,
    TrueText: rowData.TrueText,
    TrueValues: rowData.TrueValues,
    FalseText: rowData.FalseText,
    FalseValues: rowData.FalseValues,
    Source: SoureceStepValues.Source,
    equipments: SoureceStepValues.equipments,
  });
  // Resets touched state for input fields
  setTouched({
    DecimalPlaces: false,
    UnitofMeasure: false,
    Maximumvalue: false,
    MinimumValue: false,
    DropText: false,
    DropValue: false,
    TrueText: false,
    TrueValues: false,
    FalseText: false,
    FalseValues: false,
  });
  // Updates related states
  setControlTypeValue(rowData.controlType.value); // Sets control type value
  setRowPropetiesTagName(rowData.TagName); // Sets row properties tag name
  setRowPropetiesTagAddress(rowData.TagAddress); // Sets row properties tag address
  setPropertiesShow(true); // Shows properties panel
  setFields(rowData.fields); // Sets fields
};

// Handles change of selected file
const handleFileChange = (e) => {
  const file = e.target.files[0]; // Retrieves selected file
  // Sets selected file to state (values.UploadPicture)
};

// Body for template creation
const TemplateBody = {
  userId: 0,
  TemplateName: values?.TemplateName,
  sourceId: values?.Source?.value,
  equipmentId: values?.equipments?.value,
  ccNumber: values?.Ccno,
  templateDetails: SaveGroupfilteredData?.map((group, idx) => ({
    groupId: idx + 1,
    groupName: group.groupName,
    tags: group.rows.map((Tag) => {
      let properties = [];
      // Sets properties based on control type
      if (Tag?.controlType?.value === 1) {
        properties = [
          { PropertyId: 8, PropertyValue: Tag?.UnitofMeasure },
          { PropertyId: 9, PropertyValue: Tag?.DecimalPlaces },
          { PropertyId: 11, PropertyValue: Tag?.MinimumValue },
          { PropertyId: 12, PropertyValue: Tag?.Maximumvalue },
        ];
      } else if (Tag?.controlType?.value === 2) {
        properties = Tag?.fields
          ?.map((field, index) => [
            { PropertyId: 1 + index * 0, PropertyValue: field?.DropText },
            { PropertyId: 2 + index * 0, PropertyValue: field?.Dropvalue },
          ])
          .flat();
      } else if (Tag?.controlType?.value === 3) {
        properties = [
          { PropertyId: 4, PropertyValue: Tag?.TrueText },
          { PropertyId: 6, PropertyValue: Tag?.TrueValues },
          { PropertyId: 5, PropertyValue: Tag?.FalseText },
          { PropertyId: 7, PropertyValue: Tag?.FalseValues },
        ];
      }

      return {
        tagId: Tag?.TagId,
        controlTypeId: Tag?.controlType?.value,
        tagName: Tag?.TagName,
        tagAddress: Tag?.TagAddress,
        dataType: Tag?.DataType,
        properties,
      };
    }),
  })),
};

// Saves template using API
const SaveStep = () => {
  // Displays confirmation dialog
  Swal.fire({
    title: "Do you want to save the Template?",
    showDenyButton: true,
    confirmButtonText: "Save",
    denyButtonText: "Back",
  }).then((result) => {
    if (result.isConfirmed) {
      setActiveStep(0); // Sets active step to 0
      SaveTemplate(); // Calls function to save template
    } else if (result.isDenied) {
      setActiveStep(4); // Sets active step to 4 on denial
    }
  });
};

// Retrieves source step values from state
const SoureceStepValues = useSelector((state) => state.RMS.SoureceStepValues);

//  mainting the state of the field  between steps
useEffect(() => {
  // Effect to set form values based on active step change
  setValues({
    TemplateName: SoureceStepValues.TemplateName,
    Source: SoureceStepValues.Source,
    equipments: SoureceStepValues.equipments,
    Ccno: SoureceStepValues.Ccno,
  });
}, [ActiveStep]);

// Function to clear all states and reset modal state
const CLoseModel = () => {
  setTouched({
    TemplateName: false,
    Source: false,
    equipments: false,
    Ccno: false,
  });
  setValues(initialValues);
  setTemplateShow(false);
  setSelectedTagsData([]);
  setAddGroup(0);
};

// Function to handle API call for saving a template
const SaveTemplate = () => {
  const endpoint = `${RecipeBaseUrl}Template/Create`;
  const body = TemplateBody;

  axios.post(endpoint, body)
    .then((response) => {
      // Success notification and state reset after template creation
      swal({
        title: "Complete!",
        text: "Template Created Successfully!",
        icon: "success",
        timer: 5000,
        buttons: false,
      });
      setTimeout(() => {
        CLoseModel();
        setActiveStep(0);
        dispatch(ResetAddRecipeTemplate());
      }, 5001);
    })
    .catch((error) => {
      // Error handling for failed template creation
      console.error(error);
      swal({
        title: "Error!",
        text: "Failed to create template!",
        icon: "error",
        timer: 5000,
        buttons: false,
      });
    });
};

// Determines the width of a table based on PropertiesShow state
const TableWidth = PropertiesShow ? "70%" : "100%";

// Function to set row class name based on row color property
const getRowClassName = (params) => {
  if (params.row.colors === "#ff0000") {
    return "red-row";
  } else if (params.row.colors === "#70d8bd") {
    return "green-row";
  }
  return "";
};

// Retrieves validation count from Redux store and notifies user
const ValidationChecked = useSelector((state) => state.RMS.ValidationCount);
const validateRowNotification = (updatedTagsData) => {
  const redColorCount = updatedTagsData.filter((tag) => tag.colors === "#ff0000").length;
  dispatch(UpdateValidationCount(redColorCount));
  if (redColorCount !== 0) {
    swal({
      title: "Warning!",
      text: `You have ${redColorCount} pending entries`,
      icon: "warning",
      timer: 5000,
      buttons: false,
    });
  } else {
    swal({
      title: "Complete!",
      text: "All entries are Validated",
      icon: "success",
      timer: 1000,
      buttons: false,
    });
  }
};

// Validates each row and updates its color based on completeness
const validateRows = () => {
  const updatedTagsData = selectedTagsData.map((tag) => {
    let hasEmptyProperties = false;
    if (!tag.controlType || typeof tag.controlType.value === "undefined") {
      hasEmptyProperties = true;
    } else {
      if (tag.controlType.value === 1) {
        hasEmptyProperties =
          !tag.UnitofMeasure ||
          !tag.DecimalPlaces ||
          !tag.Maximumvalue ||
          !tag.MinimumValue;
      } else if (tag.controlType.value === 2) {
        hasEmptyProperties =
          !tag.fields ||
          tag.fields.length === 0 ||
          !tag.fields.every((field) => field.DropText && field.Dropvalue);
      } else if (tag.controlType.value === 3) {
        hasEmptyProperties =
          !tag.TrueText ||
          !tag.TrueValues ||
          !tag.FalseText ||
          !tag.FalseValues;
      }
    }
    return {
      ...tag,
      colors: hasEmptyProperties ? "#ff0000" : tag.colors,
    };
  });
  validateRowNotification(updatedTagsData);
  setSelectedTagsData(updatedTagsData);
  dispatch(AddGroupingRowData(updatedTagsData));
};

// Retrieves Redux state for various functionalities
const SourceTemplateName = useSelector((state) => state.RMS.TemplateNme);
const SelectedRowProperties = useSelector((state) => state.RMS.SelectedRowProperties);

// Review page functionalities
const GroupingRowData = useSelector((state) => state.RMS.GroupingRowData);
const groupNames = useSelector((state) => state.RMS.GroupNames);

// Groups rows based on status and merges with group names
const groupedArrays = Object.entries(
  GroupingRowData.reduce((acc, row) => {
    if (!acc[row.Status + 1]) {
      acc[row.Status + 1] = [];
    }
    acc[row.Status + 1].push(row);
    return acc;
  }, {})
).map(([status, rows], index) => ({
  groupName: groupNames[index + 1] || "Ungrouped",
  rows,
}));

// Filters grouped data based on search term
const filterResults = (searchTerm) => {
  return groupedArrays.filter((group) => {
    if (group.groupName.toLowerCase().includes(searchTerm.toLowerCase())) {
      return true;
    }
    return group.rows.some((row) => {
      return (
        row.TagId.toString().includes(searchTerm) ||
        row.TagName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.TagAddress.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  });
};

// Updates filtered data based on search term and dependencies
useEffect(() => {
  const filteredData = filterResults(GroupsearchTerm);
  const filteredData1 = filterResults("");
  setSaveGroupfilteredData(filteredData1);
  setGroupfilteredData(filteredData);
}, [GroupsearchTerm, GroupingRowData, groupNames]);

  
  return (
    <Box marginLeft="20px">
      {TemplateShow ? (
        <Box style={{ display: "flex", marginTop: "-7%", marginLeft: "22%" }}>
          <Header subtitle="Template Name :" />{" "}
          <Header subtitle={values.TemplateName} />{" "}
          <ModeEditOutlineIcon onClick={() => setTemplateShow(false)} />
        </Box>
      ) : (
        <Form.Group
          className="mb-2"
          style={{ display: "flex", marginTop: "-6%", marginLeft: "22%" }}
        >
          <Form.Label className="lblHdrclass required">
            Template Name
          </Form.Label>
          <Col sm="5" style={{ marginTop: "-1%" }}>
            <Form.Control
              width="50%"
              type="text"
              name="TemplateName"
              placeholder="Template Name"
              autoComplete="off"
              value={values.TemplateName}
              onChange={handleChange}
              onKeyUp={handleBlurForSelect("TemplateName")}
              onBlur={handleBlurForSelect("TemplateName")}
            />
            {errors.TemplateName && touched.TemplateName && (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.TemplateName}
              </div>
            )}
          </Col>
        </Form.Group>
      )}

      <Box sx={{ width: "100%", marginLeft: "-80px", marginBottom: "-30px" }}>
        <Stepper activeStep={ActiveStep} alternativeLabel>
          {steps.map((label, index) => (
            <Step
              key={label}
              onClick={() => handleStepClick(index)}
              completed={index < ActiveStep}
            >
              <StepLabel color="#70d8bd">
                <Header subtitle={label} />
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>
      <hr />
      <Box>
        <Modal
          size="lg"
          aria-labelledby="contained-modal-title-vcenter"
          centered
          show={tagSelection}
          onHide={() => SettagSelction(false)}
          style={{ color: "black" }}
        >
          <Modal.Header closeButton>
            <Modal.Title id="contained-modal-title-vcenter">
              Tag Selection
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ color: "black" }}>
            <Box margin="10px" width="50%" marginLeft="-1px">
              <Form.Control
                type="text"
                name="Search"
                autoComplete="off"
                maxLength={30}
                placeholder="Search"
                width="15%"
                margin="20px"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              ></Form.Control>
            </Box>

            <div style={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={filteredRows}
                columns={columns}
                pageSize={5}
                getRowId={getRowId}
                checkboxSelection
                onRowSelectionModelChange={handleRowSelectionChange}
                selectionModel={selectedTags}
              />
            </div>

            <Button
              color="secondary"
              variant="contained"
              style={{
                backgroundColor: "#70d8bd",
                width: "100px",
                float: "right",
                margin: "2px",
                marginRight: "7%",
              }}
              onClick={() => {
                handleSelectedTagsSubmit();
                SettagSelction(false);
              }}
            >
              Submit
            </Button>
            <Button
              variant="danger"
              style={{
                width: "100px",
                float: "right",
                margin: "2px",
                marginRight: "2%",
              }}
              onClick={() => {
                SettagSelction(false);
              }}
            >
              Close
            </Button>
          </Modal.Body>
        </Modal>

        <Form>
          {ActiveStep === 0 && (
            <Box>
              <Box display="flex" alignItems="baseline" gap={10}>
                <Form.Group as={Row}>
                  <Form.Label className="lblHdrclass required">
                    Source
                  </Form.Label>
                  <Select
                    options={SourceOptions}
                    onChange={handleSourceChange}
                    value={values.Source}
                    onBlur={() => setTouched({ ...touched, Source: true })}
                    placeholder="Select Source"
                    styles={colourStyles}
                  />
                  {errors.Source && touched.Source && (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Source}
                    </div>
                  )}
                </Form.Group>
                <Form.Group as={Row}>
                  <Form.Label className="lblHdrclass required">
                    Equipment
                  </Form.Label>
                  <Select
                    options={EquipmentOptions}
                    onChange={handleEquipmentChange}
                    value={values.equipments}
                    onBlur={() => setTouched({ ...touched, equipments: true })}
                    placeholder="Select Equipment"
                    styles={colourStyles}
                    isDisabled={tagSource}
                  />
                  {errors.equipments && touched.equipments && (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.equipments}
                    </div>
                  )}
                </Form.Group>
                <Form.Group as={Row}>
                  <Form.Label className="lblHdrclass required">
                    Change Control No
                  </Form.Label>
                  <Form.Control
                    style={{ marginLeft: "10px", width: "97%" }}
                    type="text"
                    name="Ccno"
                    placeholder="Change Control Number"
                    autoComplete="off"
                    value={values.Ccno}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    onKeyUp={handleBlur}
                  />
                  {errors.Ccno && touched.Ccno && (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Ccno}
                    </div>
                  )}
                </Form.Group>
              </Box>
              <Box height="57vh">
                <Box
                  display="flex"
                  alignItems="baseline"
                  justifyContent="space-between"
                  gap={10}
                >
                  <h5 style={{ color: "#70d8bd" }}>Selected Tags</h5>
                  {values?.equipments?.value && values?.Source?.value && (
                    <Button
                      color="secondary"
                      variant="contained"
                      style={{
                        backgroundColor: "#70d8bd",
                        width: "100px",
                        float: "right",
                        margin: "2px",
                        marginRight: "7%",
                      }}
                      onClick={() => {
                        SettagSelction(true);
                      }}
                    >
                      Add Tags
                    </Button>
                  )}
                </Box>
                <div style={{ height: 350, width: "100%" }}>
                  <DataGrid
                    rows={selectedTagsData}
                    columns={Tagcolumns}
                    pageSize={5}
                    getRowId={getRowId}
                  />
                </div>
                <Button
                  color="secondary"
                  variant="contained"
                  style={{
                    backgroundColor: "#70d8bd",
                    width: "100px",
                    float: "right",
                    margin: "2px",
                    marginRight: "7%",
                  }}
                  onClick={handleSourceSubmit}
                >
                  Next
                </Button>
              </Box>
            </Box>
          )}

          {/* Control  */}
          {ActiveStep == 1 ? (
            <Box>
              <Box>
                <Box display="flex" alignItems="baseline" gap={10}>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Source
                    </Form.Label>

                    <Select
                      placeholder="Select Source"
                      styles={colourStyles}
                      defaultValue={values.Source}
                      isDisabled
                    />
                  </Form.Group>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Equipment
                    </Form.Label>

                    <Select
                      placeholder="Select Equipment"
                      styles={colourStyles}
                      defaultValue={values.equipments}
                      isDisabled
                    />
                  </Form.Group>
                </Box>

                <Box>
                  <h5 style={{ color: "#70d8bd" }}>Selected Tags </h5>
                  <Box
                    display="flex"
                    justifyContent="flex-end"
                    gap={2}
                    margin="10px"
                    marginTop="-4%"
                  >
                    {isChecked ? (
                      <Box
                        display="flex"
                        onClick={ListCheckhandleChange}
                        style={{
                          width: "100px",
                          height: "35px",
                          backgroundColor: "rgb(224 221 221)",
                          padding: "5px",
                          borderRadius: "4px",
                        }}
                      >
                        <Header subtitle="List View" />
                        <FormatListNumberedIcon style={{ marginTop: "5px" }} />
                      </Box>
                    ) : (
                      <Box
                        display="flex"
                        onClick={CheckhandleChange}
                        style={{
                          width: "110px",
                          height: "35px",
                          backgroundColor: "rgb(224 221 221)",
                          padding: "5px",
                          borderRadius: "4px",
                        }}
                      >
                        <Header subtitle="Detail View" />
                        <ViewCozyIcon style={{ marginTop: "5px" }} />
                      </Box>
                    )}
                  </Box>

                  {isChecked ? (
                    <>
                      <Box height="54vh" overflow="auto">
                        {selectedTagsData.map((Row) => {
                          const BgColor = Row.colors ? Row.colors : "red";
                          return (
                            <DeatilView
                              BgColor="#f7f4f4"
                              TagId={Row.TagId}
                              data={Row}
                              field={Row.fields}
                              ChangeBackGroungColor={ChangeBackGroungColor}
                            />
                          );
                        })}
                      </Box>

                      <Box>
                        <ButtonToolbar
                          style={{
                            marginLeft: "-8px",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(2);
                            }}
                          >
                            Next
                          </Button>
                        </ButtonToolbar>
                      </Box>
                    </>
                  ) : (
                    <Box>
                      <Box display="flex" gap="10px">
                        <div style={{ height: 350, width: TableWidth }}>
                          <DataGrid
                            rows={selectedTagsData}
                            columns={controlColumns}
                            pageSize={5}
                            getRowId={(row) => row.TagId} 
                            onRowClick={handleRowClick}
                            // getRowClassName={getRowClassName}
                          />
                        </div>
                        {PropertiesShow && (
                          <>
                            <Box
                              display="block"
                              alignItems="baseline"
                              gap={10}
                              width="30%"
                              className="ScrollContainer3"
                            >
                              <Form style={{ marginBottom: "20px" }}>
                                <Box
                                  display="flex"
                                  justifyContent="space-between"
                                  marginBottom="-40px"
                                >
                                  <Header
                                    subtitle={`Properties of ${RowPropetiesTagName} (${RowPropetiesTagAddress})`}
                                  />

                                  <CloseIcon
                                    color="red"
                                    onClick={() => setPropertiesShow(false)}
                                  />
                                </Box>

                                <hr />
                                <Box marginRight={5} marginLeft={2}>
                                  {ControlTypeValue &&
                                    ControlTypeValue === 1 && (
                                      <>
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
                                            onBlur={handleBlurForSelect(
                                              "UnitofMeasure"
                                            )}
                                            onKeyUp={handleBlurForSelect(
                                              "UnitofMeasure"
                                            )}
                                            maxLength={30}
                                          />
                                          {errors.UnitofMeasure &&
                                            touched.UnitofMeasure && (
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
                                            onBlur={handleBlurForSelect(
                                              "DecimalPlaces"
                                            )}
                                            onKeyUp={handleBlurForSelect(
                                              "DecimalPlaces"
                                            )}
                                            min={1}
                                            max={6}
                                          />
                                          {errors.DecimalPlaces &&
                                            touched.DecimalPlaces && (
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
                                            onBlur={handleBlurForSelect(
                                              "MinimumValue"
                                            )}
                                            onKeyUp={handleBlurForSelect(
                                              "MinimumValue"
                                            )}
                                            maxLength={30}
                                          />
                                          {errors.MinimumValue &&
                                            touched.MinimumValue && (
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
                                            onBlur={handleBlurForSelect(
                                              "Maximumvalue"
                                            )}
                                            onKeyUp={handleBlurForSelect(
                                              "Maximumvalue"
                                            )}
                                            maxLength={30}
                                          />
                                          {errors.Maximumvalue &&
                                            touched.Maximumvalue && (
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
                                      </>
                                    )}

                                  {ControlTypeValue &&
                                    ControlTypeValue === 2 && (
                                      <div>
                                        {fields?.map((field, index) => (
                                          <Box
                                            display="flex"
                                            justifyContent="space-between"
                                            gap={5}
                                            marginRight={3}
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
                                                onChange={(event) =>
                                                  FiledhandleChange(
                                                    index,
                                                    event
                                                  )
                                                }
                                                onBlur={handleBlurForSelect(
                                                  "DropText"
                                                )}
                                                maxLength={30}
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
                                                onChange={(event) =>
                                                  FiledhandleChange(
                                                    index,
                                                    event
                                                  )
                                                }
                                                maxLength={30}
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
                                                onClick={() =>
                                                  handleRemoveField(index)
                                                }
                                              />
                                            </Box>
                                          </Box>
                                        ))}
                                      </div>
                                    )}
                                  {ControlTypeValue &&
                                    ControlTypeValue === 3 && (
                                      <>
                                        <Box
                                          display="flex"
                                          justifyContent="space-between"
                                          gap={10}
                                          marginRight={10}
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
                                              onBlur={handleBlurForSelect(
                                                "TrueText"
                                              )}
                                              onKeyUp={handleBlurForSelect(
                                                "TrueText"
                                              )}
                                              maxLength={30}
                                            />
                                            {errors.TrueText &&
                                              touched.TrueText && (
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
                                              onBlur={handleBlurForSelect(
                                                "TrueValues"
                                              )}
                                              onKeyUp={handleBlurForSelect(
                                                "TrueValues"
                                              )}
                                              maxLength={30}
                                            />
                                            {errors.TrueValues &&
                                              touched.TrueValues && (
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
                                        </Box>
                                        <Box
                                          display="flex"
                                          justifyContent="space-between"
                                          gap={10}
                                          marginRight={10}
                                        >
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
                                              onBlur={handleBlurForSelect(
                                                "FalseText"
                                              )}
                                              onKeyUp={handleBlurForSelect(
                                                "FalseText"
                                              )}
                                              maxLength={30}
                                            />
                                            {errors.FalseText &&
                                              touched.FalseText && (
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
                                              onBlur={handleBlurForSelect(
                                                "FalseValues"
                                              )}
                                              onKeyUp={handleBlurForSelect(
                                                "FalseValues"
                                              )}
                                              maxLength={30}
                                            />
                                            {errors.FalseValues &&
                                              touched.FalseValues && (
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
                                      </>
                                    )}
                                </Box>
                              </Form>
                            </Box>
                          </>
                        )}
                      </Box>
                      <Box>
                        <ButtonToolbar style={{ float: "right" }}>
                          <Button
                            color="secondary"
                            variant="contained"
                            style={{
                              backgroundColor: "Red",
                              margin: "10px",
                            }}
                            onClick={() => {
                              setActiveStep(0);
                              setPropertiesShow(false);
                            }}
                          >
                            Back
                          </Button>

                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(2);
                              setPropertiesShow(false);
                            }}
                          >
                            Next
                          </Button>
                        </ButtonToolbar>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          ) : (
            ""
          )}
          {ActiveStep === 2 ? (
            <Box>
              <Box>
                <Box display="flex" alignItems="baseline" gap={10}>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Source
                    </Form.Label>

                    <Select
                      placeholder="Select Source"
                      styles={colourStyles}
                      defaultValue={values.Source}
                      isDisabled
                    />
                  </Form.Group>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Equipment
                    </Form.Label>

                    <Select
                      placeholder="Select Equipment"
                      styles={colourStyles}
                      defaultValue={values.equipments}
                      isDisabled
                    />
                  </Form.Group>
                </Box>

                <Box>
                  <h5 style={{ color: "#70d8bd" }}>Selected Tags </h5>
                  <Box
                    display="flex"
                    justifyContent="flex-end"
                    gap={2}
                    margin="10px"
                    marginTop="-4%"
                  >
                    {isChecked ? (
                      <Box
                        display="flex"
                        onClick={() => setIsChecked(false)}
                        style={{
                          width: "100px",
                          height: "35px",
                          backgroundColor: "rgb(224 221 221)",
                          padding: "5px",
                          borderRadius: "4px",
                        }}
                      >
                        <Header subtitle="List View" />
                        <FormatListNumberedIcon style={{ marginTop: "5px" }} />
                      </Box>
                    ) : (
                      <Box
                        display="flex"
                        onClick={CheckhandleChange}
                        style={{
                          width: "110px",
                          height: "35px",
                          backgroundColor: "rgb(224 221 221)",
                          padding: "5px",
                          borderRadius: "4px",
                        }}
                      >
                        <Header subtitle="Detail View" />
                        <ViewCozyIcon style={{ marginTop: "5px" }} />
                      </Box>
                    )}
                  </Box>
                  {isChecked ? (
                    <>
                      <Box height="54vh" overflow="auto">
                        {selectedTagsData.map((Row) => {
                          const BgColor = Row.colors ? Row.colors : "red";
                          return (
                            <DeatilView
                              BgColor={BgColor}
                              TagId={Row.TagId}
                              data={Row}
                              field={Row.fields}
                              Review={true}
                            />
                          );
                        })}
                      </Box>

                      <Box>
                        <ButtonToolbar
                          style={{
                            marginLeft: "-8px",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(5);
                              setPropertiesShow(false);
                            }}
                          >
                            Skip Review{" "}
                          </Button>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(3);
                              setPropertiesShow(false);
                            }}
                          >
                            Next
                          </Button>
                        </ButtonToolbar>
                      </Box>
                    </>
                  ) : (
                    <Box>
                      <Box display="flex" gap="10px">
                        <div style={{ height: 350, width: TableWidth }}>
                          <DataGrid
                            rows={selectedTagsData}
                            pageSize={5}
                            getRowId={getRowId}
                            onRowClick={handleRowClick}
                            columns={controlColumns}
                            getRowClassName={getRowClassName}
                          />
                        </div>
                        {PropertiesShow && (
                          <>
                            <Box
                              display="block"
                              alignItems="baseline"
                              gap={10}
                              width="30%"
                              className="ScrollContainer3"
                            >
                              <Form style={{ marginBottom: "20px" }}>
                                <Box
                                  display="flex"
                                  justifyContent="space-between"
                                  marginBottom="-40px"
                                >
                                  <Header
                                    subtitle={`Properties of ${RowPropetiesTagName} (${RowPropetiesTagAddress})`}
                                  />

                                  <CloseIcon
                                    color="red"
                                    onClick={() => setPropertiesShow(false)}
                                  />
                                </Box>

                                <hr />
                                <Box marginRight={5} marginLeft={2}>
                                  {ControlTypeValue &&
                                    ControlTypeValue === 1 && (
                                      <>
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
                                            
                                            maxLength={30}
                                            readOnly
                                          />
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
                                            
                                            min={0}
                                            max={30}
                                            readOnly
                                          />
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
                                            
                                            maxLength={30}
                                            readOnly
                                          />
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
                                            
                                            maxLength={30}
                                            readOnly
                                          />
                                        </Form.Group>
                                      </>
                                    )}

                                  {ControlTypeValue &&
                                    ControlTypeValue === 2 && (
                                      <div>
                                        {fields?.map((field, index) => (
                                          <Box
                                            display="flex"
                                            justifyContent="space-between"
                                            gap={5}
                                            marginRight={3}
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
                                                onChange={(event) =>
                                                  FiledhandleChange(
                                                    index,
                                                    event
                                                  )
                                                }
                                                maxLength={30}
                                                readOnly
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
                                                onChange={(event) =>
                                                  FiledhandleChange(
                                                    index,
                                                    event
                                                  )
                                                }
                                                maxLength={30}
                                                readOnly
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
                                              />
                                              <DeleteIcon
                                                style={{ color: "red" }}
                                              />
                                            </Box>
                                          </Box>
                                        ))}
                                      </div>
                                    )}
                                  {ControlTypeValue &&
                                    ControlTypeValue === 3 && (
                                      <>
                                        <Box
                                          display="flex"
                                          justifyContent="space-between"
                                          gap={10}
                                          marginRight={10}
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
                                              
                                              maxLength={30}
                                              readOnly
                                            />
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
                                              
                                              maxLength={30}
                                              readOnly
                                            />
                                          </Form.Group>
                                        </Box>
                                        <Box
                                          display="flex"
                                          justifyContent="space-between"
                                          gap={10}
                                          marginRight={10}
                                        >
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
                                              
                                              maxLength={30}
                                              readOnly
                                            />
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
                                              
                                              maxLength={30}
                                              readOnly
                                            />
                                          </Form.Group>
                                        </Box>
                                      </>
                                    )}
                                </Box>
                              </Form>
                            </Box>
                          </>
                        )}
                      </Box>
                      <Box>
                        <ButtonToolbar style={{ float: "right" }}>
                          <Button
                            color="secondary"
                            variant="contained"
                            style={{
                              backgroundColor: "Red",
                              margin: "10px",
                            }}
                            onClick={() => {
                              setActiveStep(1);
                              dispatch(UpdateValidationCount(1));
                            }}
                          >
                            Back
                          </Button>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={(event) => {
                              
                              // Addproperties();
                              setPropertiesShow(false);
                              setActiveStep(2);
                              validateRows();
                            }}
                          >
                            Validate
                          </Button>

                          <Button
                            disabled={ValidationChecked != 0}
                            style={{ margin: "10px" }}
                            onClick={() => {
                              SaveStep();
                              setActiveStep(5);
                              setPropertiesShow(false);
                            }}
                          >
                            Skip Review{" "}
                          </Button>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(3);
                              setPropertiesShow(false);
                            }}
                            disabled={ValidationChecked != 0}
                          >
                            Next
                          </Button>
                        </ButtonToolbar>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          ) : (
            ""
          )}

          {/* Group */}
          {ActiveStep === 3 && (
            <Box>
              <Box>
                <Box display="flex" alignItems="baseline" gap={10}>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Source
                    </Form.Label>

                    <Select
                      placeholder="Select Source"
                      styles={colourStyles}
                      defaultValue={values.Source}
                      isDisabled
                    />
                  </Form.Group>
                  <Form.Group as={Row}>
                    <Form.Label className="lblHdrclass required">
                      Equipment
                    </Form.Label>

                    <Select
                      placeholder="Select Equipment"
                      styles={colourStyles}
                      defaultValue={values.equipments}
                      isDisabled
                    />
                  </Form.Group>
                </Box>

                <GroupRowDrag 
                handleNext ={() => {
                  setActiveStep(4);
                }}
                handleBack={() => {
                  setActiveStep(2);
                }}
             
                
                />
              </Box>
             {/* The ButtonToolbar is included in the GroupRowDrag component. 
    It handles navigation between steps, using the next step and back step functions
    passed as props to the GroupRowDrag component. */}
            </Box>
          )}
          {/* Review */}
          {ActiveStep === 4 && (
            <Box marginTop="20px">
              <Box
                display="grid"
                gridTemplateColumns="repeat(4, 1fr)"
                alignItems="baseline"
                gap={5}
                marginLeft="2%"
                marginBottom="5px"
              >
                <Form.Group as={Row}>
                  <Form.Label className="lblHdrclass required">
                    Source
                  </Form.Label>

                  <Select
                    // options={this.state.SamMethodOptions}
                    // onChange={this.SamplingMethodhandleChange}
                    placeholder="Select Source"
                    styles={colourStyles}
                    defaultValue={values.Source}
                    isDisabled
                  />
                </Form.Group>
                <Form.Group as={Row}>
                  <Form.Label className="lblHdrclass required">
                    Equipment
                  </Form.Label>

                  <Select
                    // options={this.state.SamMethodOptions}
                    // onChange={this.SamplingMethodhandleChange}
                    placeholder="Select Equipment"
                    styles={colourStyles}
                    defaultValue={values.equipments}
                    isDisabled
                  />
                </Form.Group>
                <Form.Group as={Row}>
                  <Form.Label className="lblHdrclass required"></Form.Label>

                  <Form.Control
                    type="text"
                    name="GroupsearchTerm"
                    autoComplete="off"
                    maxLength={30}
                    placeholder="Search"
                    width="15%"
                    value={GroupsearchTerm}
                    onChange={(e) => setGroupsearchTerm(e.target.value)}
                  />
                </Form.Group>
              </Box>

              <ReviewGrouping
                groupedArrays={GroupfilteredData}
                isReadOnly={true}
              />

              <Box>
                <ButtonToolbar
                  style={{ marginLeft: "-8px", justifyContent: "flex-end" }}
                >
                  <Button
                    style={{ margin: "10px" }}
                    variant="danger"
                    onClick={() => {
                      setActiveStep(3);
                    }}
                  >
                    Back
                  </Button>
                  <Button
                    style={{ margin: "10px" }}
                    variant="success"
                    onClick={() => {
                      setActiveStep(5);
                      // SaveTemplate();
                      SaveStep();
                    }}
                  >
                    Next
                  </Button>
                </ButtonToolbar>
              </Box>
            </Box>
          )}
        </Form>
      </Box>
    </Box>
  );
};

export default TagSelection;
