/* 
  author :Janardhan B, 
 description : Recipe template Creation 
  "Source",
  "Assign Controls",
  "Validation",
  "Group",
  "Review",
  "Save",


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
  const handleAddField = () => {
    setFields([...fields, { DropText: "", Dropvalue: "" }]);
  };

  // Handle removing a field from the integer drop-down input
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
    // Update the selected tags data based on a condition
const updatedPropertyData = selectedTagsData.map((tag) => {
  // If the tag's ID matches the specified property ID, update its fields and color
  if (tag.TagId === AddPropeties) {
    return {
      ...tag,
      fields: updatedTagData, // Include the updated fields
      colors: color, // Set the tag's color
    };
  } else {
    // Otherwise, return the tag unchanged
    return tag;
  }
});

// Update the state with the new tags data and dispatch actions
setSelectedTagsData(updatedPropertyData);
dispatch(AddPropertyRowData(updatedPropertyData));
dispatch(AddSelectedRowProperties(updatedPropertyData));
};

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
      // Otherwise, return the tag unchanged
      return tag;
    }
  });

  // Update the selectedTagsData state and dispatch the updated data
  setSelectedTagsData(updatedPropertyData);
  dispatch(AddPropertyRowData(updatedPropertyData));
  dispatch(AddSelectedRowProperties(updatedPropertyData));
  console.log(updatedPropertyData, "updatedPropertyData");
};

// Handle form submission with validation
const handleSourceSubmit = (event) => {
  event.preventDefault();
  setPropertiesShow(false); // Hide properties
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
      setTemplateShow(true); // Show the template
    } else {
      // There are errors, don't proceed
      console.log("Validation errors:", errors);
    }
  });
  dispatch(AddSoureceStepValues(values));
};

// Assign values for numerical dropdown
const DecimalValues = {
  UnitofMeasure: values.UnitofMeasure,
  DecimalPlaces: values.DecimalPlaces,
  Maximumvalue: values.Maximumvalue,
  MinimumValue: values.MinimumValue,
};

// Assign values for integer dropdown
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

// Assign values for boolean dropdown
const BooleanValues = {
  TrueText: values.TrueText,
  TrueValues: values.TrueValues,
  FalseText: values.FalseText,
  FalseValues: values.FalseValues,
};

// Handle property changes dynamically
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
        // Otherwise, return the tag unchanged
        return tag;
      }
    });

    // Update the state and dispatch actions
    setSelectedTagsData(PropertyData);
    dispatch(AddPropertyRowData(PropertyData));
    dispatch(AddSelectedRowProperties(PropertyData));
    console.log(selectedTagsData, "PropertyDataselectedTagsData");
  }
};

// Validate if all values are not empty
const ConstValidateData = areAllValuesNotEmpty(selectedTagsData);
console.log(ConstValidateData, "ConstValidateData");

const [ValaidateRow, setValaidateRow] = useState(false);

// Check all rows have properties then update row color
useEffect(() => {
  const checkRedColor = selectedTagsData.some(
    (tag) => tag.colors === "#ff0000"
  );
  setValaidateRow(checkRedColor);
}, [selectedTagsData]);
console.log(ValaidateRow, "ValaidateRow");

const EditGroupingData = useSelector((state) => state.RMS.GroupRowData);
console.log(JSON.stringify(EditGroupingData), "EditGroupingData");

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

// Function to get the row ID
const getRowId = (row) => row.TagId;

  // Dragged data
const GroupDragRowData = useSelector((state) => state.RMS.GroupRowData);
console.log(JSON.stringify(GroupDragRowData), "GroupDragRowData");

// Selected control types from state and update on change
const selectedControlTypes1 = useSelector(
  (state) => state.RMS.RecipeTemplate.controlTypes
);
useEffect(() => {
  setSelectedControlTypes(selectedControlTypes1);
  console.log("Found List View control type update");
}, [selectedControlTypes1]);

// API Calls
// Selected tags from state
const selectedTagsCheck = useSelector(
  (state) => state.RMS.RecipeTemplate.selectedTags
);
console.log(JSON.stringify(selectedTagsCheck), "selectedTagsCheck");

// Create a set of TagIds from selectedTagsCheck
const selectedTagIds = new Set(selectedTagsCheck.map((tag) => tag.TagId));

// Tag data
const { error: Tagerror, data: TagData } = UseApi(
  `Tags?sourceId=${values?.Source?.value}&equipmentId=${values?.equipments?.value}`
);
const TagRowData = TagData?.ObjectResult;

// Filter TagRowData based on selectedTagIds and searchTerm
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

// Source data
const { error: Sourceerror, data: SourceData } = UseApi("Sources");
const SourceOptions = SourceData?.ObjectResult.map((item) => ({
  value: item.SourceId,
  label: item.SourceName,
}));

// Equipment data
const { error: Equipmenterror, data: EquipmentData } = UseApi(
  `Equipments?sourceId=${values?.Source?.value}`
);
const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
  value: item.EquipmentId,
  label: item.EquipmentName,
}));

// Control type data
const { error: Controlerror, data: ControlData } = UseApi("ControlTypes");
const ControlOptions = ControlData?.ObjectResult?.map((item) => ({
  value: item.ControlTypeId,
  label: item.ControlTypeName,
}));

// Render input fields based on control type and update values
const renderControlTypeSelect = (params) => {
  const handleControlTypeChange = (selectedOption) => {
    setControlTypeValue(selectedOption.value);
    setPropertiesShow(true);

    let updatedTagData = {};

    // Determine which set of values to apply based on selected control type
    if (selectedOption.value === 1) {
      updatedTagData = DecimalValues;
    } else if (selectedOption.value === 2) {
      updatedTagData = IntegerValues;
    } else if (selectedOption.value === 3) {
      updatedTagData = BooleanValues;
    }

    // Update selected tags data with new control type and corresponding values
    const updatedData = selectedTagsData.map((row) => {
      if (row.TagId === params.row.TagId) {
        setAddPropeties(row.TagId);
        console.log(row.TagName, row.TagAddress, "row.TagAddress");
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

    console.log(updatedData, "selectedTagsDatacontroltype");
    console.log(selectedOption, "selectedOption");

    // Reset the values object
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
  // colums for  contro assigne table with  select drop down
  const controlColumns = [
    ...columns,
    {
      field: "controlType",
      headerName: "Control Type",
      flex: 1,
      renderCell: renderControlTypeSelect,
    },
  ];

  const handleBlurForSelect = (field) => () => {
    setFieldTouched(field, true);
  };
// onchange for source
  const handleSourceChange = (selectedOption) => {
    setFieldValue("Source", selectedOption);
    setTouched({ ...touched, Source: true });
    SettagSource(false);
    dispatch(UpdateSource(selectedOption));
  };
// oncahnge for Equipment cahnge
  const handleEquipmentChange = (selectedOption) => {
    setFieldValue("equipments", selectedOption);
    setTouched({ ...touched, equipments: true });
    dispatch({
      type: "RMS/UpdateEquipment",
      payload: selectedOption,
      target: "RecipeTemplate",
    });

    if (values.Source && values.Source.value) {
      SettagSelction(true);
    }
  };

  const ListCheckhandleChange = () => {
    setIsChecked(false);

    setPropertiesShow(false);
    setSelectedTagsData(SelectedRowProperties);
  };
  // check handle change for the list view and detail view
  const CheckhandleChange = () => {
    setIsChecked(true);
    setControlTypeValue(1);
    setPropertiesShow(false);
    console.log(selectedTagsData, "selectedTagsData2343");
    dispatch(AddSelectedRowProperties(selectedTagsData));
  };
  const ChangeBackGroungColor = () => {
    setSelectedTagsData(SelectedRowProperties);
  };
  const GroupCheckhandleChange = () => {
    setGroupChecked(!GroupChecked);
    setControlTypeValue(1);
  };
// handle the step 
  const handleStepClick = (stepIndex) => {
    setActiveStep(stepIndex);
  };
// sunmitting the slection tags from the popup and removing the duplicates 
  const handleSelectedTagsSubmit = () => {
    // Get the currently selected rows' data
    const selectedRowsData = selectedTags.map((id) =>
      TagRowData.find((row) => row.TagId === id)
    );

    // Combine the previous and new selected data
    const combinedData = [...selectedTagsData, ...selectedRowsData];

    // Remove duplicates based on TagId
    const uniqueData = Array.from(
      new Set(combinedData.map((row) => row.TagId))
    ).map((id) => combinedData.find((row) => row.TagId === id));

    // Update the state and dispatch the actions
    setSelectedTagsData(uniqueData);
    SettagSelction(false);
    dispatch(UpdateSelectedTags(uniqueData));
    dispatch(AddGroupingRowData(uniqueData));
    SettagAddButton(true);
  };

  
// deleting the item from the selected tags
  const handleDeleteRow = (tagId) => {
    const updatedData = selectedTagsData.filter((row) => row.TagId !== tagId);
    setSelectedTagsData(updatedData);
    dispatch(UpdateSelectedTags(updatedData));
  };
// selecting the row from tag selection
  const handleRowSelectionChange = (selectionModel, row) => {
    console.log(row, "selectionrow");
    setSelectedTags(selectionModel);
  };
  // assign the values to the  input fileds based on the control type for the each row
  const handleRowClick = (params) => {
    const rowData = params.row;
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
    // Upadte the related sates 
    setControlTypeValue(rowData.controlType.value);
    setRowPropetiesTagName(rowData.TagName);
    setRowPropetiesTagAddress(rowData.TagAddress);
    setPropertiesShow(true);
    setFields(rowData.fields);
    // if (rowData.controlType && rowData.controlType.value) {

    // } else {
    //   swal({
    //     title: "Warning!",
    //     text: "Please select Control Type!",
    //     icon: "warning",
    //     timer: 1000, // Automatically close after 1 second
    //     buttons: false, // Hide any buttons
    //   });
    // }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    // Do whatever you want with the selected file, for example, set it to state
    // For example, if you want to store the file object in the state:
    values.UploadPicture = file;
  };

  // Save Template api
  
// creating the  body for the inser peration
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

  const { postData, error: Saveerror, data: saveData } = useApiPost();
// api for  craeting the template creation
  const SaveStep = () => {
    Swal.fire({
      title: "Do you want to save the Template?",
      showDenyButton: true,
      confirmButtonText: "Save",
      denyButtonText: "Back",
    }).then((result) => {
      if (result.isConfirmed) {
        setActiveStep(0);
        SaveTemplate();
      } else if (result.isDenied) {
        setActiveStep(4);
      }
    });
  };
  const SoureceStepValues = useSelector((state) => state.RMS.SoureceStepValues);
//  mainting the state of the field  between steps
  useEffect(() => {
    setValues({
      TemplateName: SoureceStepValues.TemplateName,
      Source: SoureceStepValues.Source,
      equipments: SoureceStepValues.equipments,
      Ccno: SoureceStepValues.Ccno,
    });
  }, [ActiveStep]);
// clear the all sates 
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
// api for template creation
  const SaveTemplate = () => {
    const endpoint =
      "http://ec2-15-207-209-96.ap-south-1.compute.amazonaws.com:16700/api/Template/Create";
    const body = TemplateBody;

    axios
      .post(endpoint, body)
      .then((response) => {
        console.log(response.data, "responseData");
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
        console.error(error); // Log the error if needed
        // Handle error actions here
        swal({
          title: "Error!",
          text: "Failed to create template!",
          icon: "error",
          timer: 5000,
          buttons: false,
        });
      });

    // setTimeout(() => {
    //   CLoseModel();
    //   setActiveStep(0);
    //   dispatch(ResetAddRecipeTemplate());
    // }, [5001]);
  };
  const TableWidth = PropertiesShow ? "70%" : "100%";
//  update the table row color  based on the row color property
  const getRowClassName = (params) => {
    if (params.row.colors === "#ff0000") {
      return "red-row";
    } else if (params.row.colors === "#70d8bd") {
      return "green-row";
    }
    return "";
  };
  // checking the  all All entries are Validated
  const ValidationChecked = useSelector((state) => state.RMS.ValidationCount);
  const validateRowNotification = (updatedTagsData) => {
    const redColorCount = updatedTagsData.filter(
      (tag) => tag.colors === "#ff0000"
    ).length;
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
// checking the each row values are true if all values are true the set row color as green else red
  const validateRows = () => {
    console.log(selectedTagsData, "colorselectedTagsData");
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
          // Check if fields array is present and has at least one item with DropText and DropValue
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
    // update the state and dispatch the actions
    console.log(updatedTagsData, "updatedTagsData");
    validateRowNotification(updatedTagsData);
    setSelectedTagsData(updatedTagsData);
    dispatch(AddGroupingRowData(updatedTagsData));
  };

  const SourceTemplateName = useSelector((state) => state.RMS.TemplateNme);
  const SelectedRowProperties = useSelector(
    (state) => state.RMS.SelectedRowProperties
  );

  // Review page Funtionalities
  const GroupingRowData = useSelector((state) => state.RMS.GroupingRowData);
  const groupNames = useSelector((state) => state.RMS.GroupNames);

  console.log(JSON.stringify(GroupingRowData), "GroupingRowData");
  console.log(JSON.stringify(groupNames), "GroupingRowData");
// merging the groupname and row data with status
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
// filter the tag selection data based on search term and  selectedtag data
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
// update the filter data with dependency
  useEffect(() => {
    const filteredData = filterResults(GroupsearchTerm);
    const filteredData1 = filterResults("");
    setSaveGroupfilteredData(filteredData1);
    setGroupfilteredData(filteredData);
  }, [GroupsearchTerm, GroupingRowData, groupNames]);
  console.log(JSON.stringify(SaveGroupfilteredData), "SaveGroupfilteredData");
  console.log(values?.equipments?.value, "values?.equipments?.length");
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

                <GroupRowDrag />
              </Box>
              <Box>
                <ButtonToolbar
                  style={{
                    marginLeft: "-8px",
                    justifyContent: "flex-end",
                  }}
                >
                  <Button
                    color="secondary"
                    variant="contained"
                    style={{
                      backgroundColor: "Red",
                      margin: "10px",
                    }}
                    onClick={() => {
                      setPropertiesShow(false);
                      setActiveStep(2);
                    }}
                  >
                    Back
                  </Button>
                  <Button
                    style={{ margin: "10px" }}
                    onClick={() => {
                      setActiveStep(4);
                      setPropertiesShow(false);
                    }}
                  >
                    Next
                  </Button>
                </ButtonToolbar>
              </Box>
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
