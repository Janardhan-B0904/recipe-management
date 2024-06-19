
  /* 
  author :Janardhan B, 
 description : Recipe template Creation Duplicate and Edit 
  "Source",
  "Assign Controls",
  "Validation",
  "Group",
  "Review",
  "Save",


*/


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
  AddGroupName,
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
import { object } from "yup";

// Define styles for MUI components
const useStyles = makeStyles({
  completedIcon: {
    color: "green !important",
  },
});

// Custom styles for react-select component
const colourStyles = {
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    return {
      ...styles,
      backgroundColor: isFocused ? "#0096fb" : "white",
      color: isFocused ? "#fff" : "black",
    };
  },
};

// Define the steps for the stepper component
const steps = [
  "Source",
  "Assign Controls",
  "Validation",
  "Group",
  "Review",
  "Save",
];

// Initial values for the form using Formik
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

// Main component for editing recipe template
const EditRecipeTemplate = () => {
  // Theme and styles initialization
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const classes = useStyles();

  // State variables initialization
  const [ActiveStep, setActiveStep] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [GroupsearchTerm, setGroupsearchTerm] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [GroupChecked, setGroupChecked] = useState(false);
  const [tagSelection, SettagSelction] = useState(false);
  const [tagAddButton, SettagAddButton] = useState(false);
  const [tagSource, SettagSource] = useState(true);
  const [AddGroup, setAddGroup] = useState(0);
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
  const [GroupfilteredData, setGroupfilteredData] = useState("");
  const [fields, setFields] = useState([{ DropText: "", Dropvalue: "" }]);
  const [SaveGroupfilteredData, setSaveGroupfilteredData] = useState(null);

  // Formik initialization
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

  // Function to add a new field to the fields array
  const handleAddField = () => {
    setFields([...fields, { DropText: "", Dropvalue: "" }]);
  };

  // Function to remove a field from the fields array
  const handleRemoveField = (index) => {
    if (fields.length === 1) {
      return;
    }

    const newFields = fields.filter((_, i) => i !== index);
    setFields(newFields);

    const updatedTagData = newFields;

    const areAllValuesNotEmpty = (data) => {
      return data.every(
        (field) => field.DropText.trim() !== "" && field.Dropvalue.trim() !== ""
      );
    };

    const color = areAllValuesNotEmpty(updatedTagData) ? "#70d8bd" : "#ff0000";

    const updatedPropertyData = selectedTagsData.map((tag) => {
      if (tag.TagId === AddPropeties) {
        return {
          ...tag,
          fields: updatedTagData,
          colors: color,
        };
      } else {
        return tag;
      }
    });

    setSelectedTagsData(updatedPropertyData);
    dispatch(AddPropertyRowData(updatedPropertyData));
    dispatch(AddSelectedRowProperties(updatedPropertyData));
  };

  // Function to handle changes in field values
  const FiledhandleChange = (index, event) => {
    const newFields = fields.map((field, i) => {
      if (i === index) {
        return { ...field, [event.target.name]: event.target.value };
      }
      return field;
    });
    setFields(newFields);

    const areAllValuesNotEmpty = (data) => {
      return data.every(
        (field) => field.DropText.trim() !== "" && field.Dropvalue.trim() !== ""
      );
    };

    const color = areAllValuesNotEmpty(newFields) ? "#70d8bd" : "#ff0000";

    const updatedPropertyData = selectedTagsData.map((tag) => {
      if (tag.TagId === AddPropeties) {
        return {
          ...tag,
          fields: newFields,
          colors: color,
        };
      } else {
        return tag;
      }
    });

    setSelectedTagsData(updatedPropertyData);
    dispatch(AddPropertyRowData(updatedPropertyData));
    dispatch(AddSelectedRowProperties(updatedPropertyData));
  };

  const dispatch = useDispatch();

  // source step validation check 
  const handleSourceSubmit = (event) => {
    event.preventDefault();
    setPropertiesShow(false);
    setTouched({
      TemplateName: true,
      equipments: true,
      Source: true,
      equipments: true,
      Ccno: true,
    });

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
        setActiveStep(1);
        setTemplateShow(true);
      } else {
        // There are errors, don't proceed
        console.log("Validation errors:", errors);
      }
    });
    dispatch(AddSoureceStepValues(values));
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
  // method for check all the values are assign or not
  const areAllValuesNotEmpty = (obj) => {
    if (obj === undefined || obj === null) {
      return false;
    }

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
// Dynamically handle the inpt cahges of th input fileds based name and value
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

    if (updatedTagData) {
      const color = areAllValuesNotEmpty(updatedTagData)
        ? "#70d8bd"
        : "#ff0000";

      const PropertyData = selectedTagsData.map((tag) => {
        if (tag.TagId === AddPropeties) {
          return {
            ...tag,
            ...updatedTagData,
            colors: color,
          };
        } else {
          return tag;
        }
      });

      setSelectedTagsData(PropertyData);
      dispatch(AddPropertyRowData(PropertyData));
      dispatch(AddSelectedRowProperties(PropertyData));
      console.log(selectedTagsData, "PropertyDataselectedTagsData");
    }
  };
// checking all the  values are prasent in the array
  const ConstValidateData = areAllValuesNotEmpty(selectedTagsData);
  console.log(ConstValidateData, "ConstValidateData");
  const Addproperties = () => {
    const PropertyData = selectedTagsData.map((tag) => {
      if (tag.TagId === AddPropeties) {
        return {
          ...tag,
          values,
          colors: "#70d8bd",
        };
      } else {
        return tag; // Return the original tag if the condition is not met
      }
    });
    setSelectedTagsData(PropertyData);
    dispatch(AddPropertyRowData(PropertyData));
    console.log(selectedTagsData, "selectedTagsData");
  };

  const [ValaidateRow, setValaidateRow] = useState(false);

  useEffect(() => {
    const checkRedColor = selectedTagsData?.some(
      (tag) => tag.colors === "#ff0000"
    );
    setValaidateRow(checkRedColor);
  }, [selectedTagsData]);
  console.log(ValaidateRow, "ValaidateRow");

  const EditGroupingData = useSelector((state) => state.RMS.GroupRowData);
  console.log(JSON.stringify(EditGroupingData), "EditGroupingData");
// colums for the fist table
  const Tagcolumns = [
    { field: "TagId", headerName: "S.No", flex: 1, width: 100 },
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
  // colums for the other table
  const columns = [
    { field: "TagId", headerName: "S.No", flex: 1, width: 100 },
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
  const getRowId = (row) => row.TagId;

  // Dragged data
  const GroupDragRowData = useSelector((state) => state.RMS.GroupRowData);
  console.log(JSON.stringify(GroupDragRowData), "GroupDragRowData");
  const selectedControlTypes1 = useSelector(
    (state) => state.RMS.RecipeTemplate.controlTypes
  );
  useEffect(() => {
    setSelectedControlTypes(selectedControlTypes1);
    console.log("Found List View control type update");
  }, [selectedControlTypes1]);
  const selectedTagsCheck = useSelector((state) => state.RMS.RecipeTemplate.selectedTags);
console.log(JSON.stringify(selectedTagsCheck), "selectedTagsCheck");

// Create a set of TagIds from selectedTagsCheck
const selectedTagIds = new Set(selectedTagsCheck?.map(tag => tag.TagId));

  // Api Calls

  const { error: Tagerror, data: TagData } = UseApi(
    `Tags?sourceId=${values?.Source?.value}&equipmentId=${values?.equipments?.value}`
  );
  const TagRowData = TagData?.ObjectResult;

  let filteredRows = [];
  if (TagRowData) {
    // Filter out rows with TagId present in selectedTagIds
    filteredRows = TagRowData.filter(row => !selectedTagIds.has(row.TagId));
  
    // Further filter based on searchTerm if needed
    if (searchTerm) {
      filteredRows = filteredRows.filter(
        (row) =>
          row.TagName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.TagAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.TagId.toString().includes(searchTerm)
      );
    }
  }

  // Source
  const { error: Sourceerror, data: SourceData } = UseApi("Sources");
  const SourceOptions = SourceData?.ObjectResult.map((item) => ({
    value: item.SourceId,
    label: item.SourceName,
  }));
  // Equipment

  const { error: Equipmenterror, data: EquipmentData } = UseApi(
    `Equipments?sourceId=${values?.Source?.value}`
  );
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Control type
  const { error: Controlerror, data: ControlData } = UseApi("ControlTypes");
  const ControlOptions = ControlData?.ObjectResult?.map((item) => ({
    value: item.ControlTypeId,
    label: item.ControlTypeName,
  }));
// hande the  onchange of the select dropdown  and assign the values to the particular row
  const renderControlTypeSelect = (params) => {
    const handleControlTypeChange = (selectedOption) => {
      setControlTypeValue(selectedOption.value);
      setPropertiesShow(true);

      let updatedTagData = {};

      if (selectedOption.value === 1) {
        updatedTagData = DecimalValues;
      } else if (selectedOption.value === 2) {
        updatedTagData = IntegerValues;
      } else if (selectedOption.value === 3) {
        updatedTagData = BooleanValues;
      }

      const updatedData = selectedTagsData.map((row) => {
        if (row.TagId === params.row.TagId) {
          setAddPropeties(row.TagId);
          return {
            ...row,
            controlType: selectedOption,
            ...updatedTagData,
          };
        }
        return row;
      });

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
  // coloums for the table which having the  control type drop down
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
// source oncahnge
  const handleSourceChange = (selectedOption) => {
    setFieldValue("Source", selectedOption);
    setTouched({ ...touched, Source: true });
    SettagSource(false);
    dispatch(UpdateSource(selectedOption));
  };
// equipment onchange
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

  const handleStepClick = (stepIndex) => {
    setActiveStep(stepIndex);
  };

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

    // Update the state
    setSelectedTagsData(uniqueData);
    SettagSelction(false);
    dispatch(UpdateSelectedTags(uniqueData));
    dispatch(AddGroupingRowData(uniqueData));
    SettagAddButton(true);
  };

  console.log(JSON.stringify(selectedTagsData), "SelectedTagsData");
  console.log(JSON.stringify(filteredRows), "filteredRows");
// delete the row from slected item and upadate the selected items
  const handleDeleteRow = (tagId) => {
    const updatedData = selectedTagsData.filter((row) => row.TagId !== tagId);
    setSelectedTagsData(updatedData);
    dispatch(UpdateSelectedTags(updatedData));
  };

  const handleRowSelectionChange = (selectionModel, row) => {
    console.log(row, "selectionrow");
    setSelectedTags(selectionModel);
  };
  // assign the values to the particular input filed when click on the row of the table
  const handleRowClick = (params) => {
    console.log(JSON.stringify(params.row), "rowData122312");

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
    setControlTypeValue(rowData.controlType.value);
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

  const TemplateId = useSelector((state) => state.RMS.TemplateId);
  const TemplateBody = {
    TemplateId: TemplateId,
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
//  post method of Edit recipe template
  const SaveStep = () => {
    Swal.fire({
      title: "Do you want to save the Template?",
      showDenyButton: true,
      confirmButtonText: "Update",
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
  const TemplateID = useSelector((state) => state.RMS.TemplateId);

  const { error: error, data: Templatedata } = UseApi(`Template/${TemplateID}`);
  const EditData = Templatedata?.ObjectResult;

  console.log(JSON.stringify(EditData), "EditDataapi");
//  update the intial values with  edited data getting from the api
  useEffect(() => {
    console.log(EditData?.TemplateName, "EditData?.TemplateName");
    setValues((prevValues) => ({
      ...prevValues,
      TemplateName: EditData?.TemplateName,
      Source: EditData?.Source,
      equipments: EditData?.Equipment,
      Ccno: EditData?.CCNumber,
    }));

    let groupCount = {};
    let GroupCount = 0;

    if (EditData?.TemplateDetails) {
      groupCount = EditData.TemplateDetails.reduce((acc, item) => {
        acc[item.GroupName] = (acc[item.GroupName] || 0) + 1;
        return acc;
      }, {});

      GroupCount = Object.keys(groupCount).length;
    }

    console.log(GroupCount, "EditGroupName");

    const EditGroupName = EditData?.TemplateDetails.reduce((acc, item, idx) => {
      acc[idx + 1] = item.GroupName;
      return acc;
    }, {});

    
   
//  update  and assign the data to the particulr row  using map method
    const Editselecteddata = EditData?.TemplateDetails?.flatMap((Tags) =>
      Tags.Tags.map((Tag, idx) => {
        const baseObject = {
          TagId: Tag.TagId,
          TagName: Tag.TagName,
          TagAddress: Tag.TagAddress,
          DataType: Tag.DataType,
          controlType: ControlOptions[Tag?.ControlTypeId - 1],
          Status: idx + 2,
          id: Tag.TagId, // Adding the id property for DataGrid
          colors: "#70d8bd",
        };
    
        let conditionalProperties = {};
    
        if (Tag?.ControlTypeId == 1) {
          conditionalProperties = {
            UnitofMeasure: Tag.Properties.find((Pro) => Pro.PropertyId === 8)?.PropertyValue,
            DecimalPlaces: Tag.Properties.find((Pro) => Pro.PropertyId === 9)?.PropertyValue,
            Maximumvalue: Tag.Properties.find((Pro) => Pro.PropertyId === 12)?.PropertyValue,
            MinimumValue: Tag.Properties.find((Pro) => Pro.PropertyId === 11)?.PropertyValue,
          };
        } else if (Tag?.ControlTypeId === 2) {
          const filteredProperties = Tag.Properties.filter(
            (Pro) => Pro.PropertyId === 1 || Pro.PropertyId === 2
          );
    
          const pairedFields = [];
          for (let i = 0; i < filteredProperties.length; i += 2) {
            const DropText = filteredProperties[i].PropertyId === 1 ? filteredProperties[i].PropertyValue : "";
            const Dropvalue = filteredProperties[i].PropertyId === 2 ? filteredProperties[i].PropertyValue : "";
            const nextDropText =
              filteredProperties[i + 1] && filteredProperties[i + 1].PropertyId === 1
                ? filteredProperties[i + 1].PropertyValue
                : "";
            const nextDropvalue =
              filteredProperties[i + 1] && filteredProperties[i + 1].PropertyId === 2
                ? filteredProperties[i + 1].PropertyValue
                : "";
    
            if (DropText || Dropvalue || nextDropText || nextDropvalue) {
              pairedFields.push({
                DropText: DropText || nextDropText,
                Dropvalue: Dropvalue || nextDropvalue,
              });
            }
          }
    
          conditionalProperties = {
            fields: pairedFields,
          };
        } else if (Tag?.ControlTypeId == 3) {
          conditionalProperties = {
            TrueText: Tag.Properties.find((Pro) => Pro.PropertyId === 4)?.PropertyValue,
            TrueValues: Tag.Properties.find((Pro) => Pro.PropertyId === 6)?.PropertyValue,
            FalseText: Tag.Properties.find((Pro) => Pro.PropertyId === 5)?.PropertyValue,
            FalseValues: Tag.Properties.find((Pro) => Pro.PropertyId === 7)?.PropertyValue,
          };
        }
    
        return { ...baseObject, ...conditionalProperties };
      })
    );
    
    // After the loop, update the state
    setFields(Editselecteddata);
    

    console.log(JSON.stringify(Editselecteddata), "Editselecteddata");
    // Dispatch actions
    dispatch(AddAddGroupCount(GroupCount));
    dispatch(AddGroupingRowData(Editselecteddata));

    if (EditGroupName && typeof EditGroupName === "object") {
      Object.entries(EditGroupName).forEach(([index, name]) => {
        dispatch(AddGroupName({ index, name }));
      });
    }

    dispatch(UpdateSelectedTags(Editselecteddata));
    setSelectedTagsData(Editselecteddata);
    // // setAddGroup(EditData?.tags.length);
    // setControlTypeValue(EditData?.TemplateProperties[0]?.ControlType.value);
    console.log(
      JSON.stringify(selectedTagsData),
      "TemplateBodyvaluesselectedTagsData"
    );
  }, [EditData]);

  useEffect(() => {
    setValues({
      TemplateName: SoureceStepValues.TemplateName,
      Source: SoureceStepValues.Source,
      equipments: SoureceStepValues.equipments,
      Ccno: SoureceStepValues.Ccno,
    });
  }, [ActiveStep]);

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
// post method for thr  edit template
  const SaveTemplate = () => {
    const endpoint =
      "http://ec2-15-207-209-96.ap-south-1.compute.amazonaws.com:16700/api/Template/Edit";
    const body = TemplateBody;

    axios
      .post(endpoint, body)
      .then((response) => {
        console.log(response.data);
        swal({
          title: "Complete!",
          text: "Template Updated Successfully!",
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
          text: "Failed to update template!",
          icon: "error",
          timer: 5000,
          buttons: false,
        });
      });

    setTimeout(() => {
      CLoseModel();
      setActiveStep(0);
      dispatch(ResetAddRecipeTemplate());
    }, [5001]);
  };

  const TableWidth = PropertiesShow ? "70%" : "100%";

  const getRowClassName = (params) => {
    if (params.row.colors === "#ff0000") {
      return "red-row";
    } else if (params.row.colors === "#70d8bd") {
      return "green-row";
    }
    return "";
  };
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

    validateRowNotification(updatedTagsData);
    setSelectedTagsData(updatedTagsData);
    dispatch(AddGroupingRowData(updatedTagsData));
  };

  const SourceTemplateName = useSelector((state) => state.RMS.TemplateNme);
  const SelectedRowProperties = useSelector(
    (state) => state.RMS.SelectedRowProperties
  );

  const GroupingRowData = useSelector((state) => state.RMS.GroupingRowData);
  const groupNames = useSelector((state) => state.RMS.GroupNames);

  console.log(JSON.stringify(GroupingRowData), "GroupingRowData");
  console.log(JSON.stringify(groupNames), "GroupingRowData");

  const groupedArrays = GroupingRowData
    ? Object.entries(
        GroupingRowData.reduce((acc, row) => {
          const statusKey = row.Status;
          if (!acc[statusKey]) {
            acc[statusKey] = [];
          }
          acc[statusKey].push(row);
          return acc;
        }, {})
      ).map(([status, rows], index) => ({
        groupName: groupNames[status - 1] || "Ungrouped",
        rows,
      }))
    : [];

  const filterResults = (searchTerm) => {
    return groupedArrays.filter((group) => {
      if (group?.groupName?.toLowerCase().includes(searchTerm.toLowerCase())) {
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
              // onClick={() => handleStepClick(index)}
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
                rows={filteredRows || []}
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
                    rows={selectedTagsData || []}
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
                              BgColor={BgColor}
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
                            rows={selectedTagsData || []}
                            columns={controlColumns}
                            pageSize={5}
                            getRowId={(row) => row.TagId} // Adjust this to your actual row id property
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
                                  <Header subtitle="Properties" />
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
                                            min={0}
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
                            rows={selectedTagsData || []}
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
                                  <Header subtitle="Properties" />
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

export default EditRecipeTemplate;
