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
import swal from "sweetalert";
import { useDispatch, useSelector } from "react-redux";
import {
  AddEditRowData,
  AddPropertyRowData,
  UpdateCCNumber,
  UpdateControlTypes,
  UpdateEquipment,
  UpdateSelectedTags,
  UpdateSource,
} from "../../Features/RecipeSlice";
import UseApi from "../../CustomComponents/UseApi";
import { TagSelectionValidationSchema } from "./TagSelectionValidationSchema";
import { useFormik } from "formik";
import DetailView from "./DeatilView";
import * as AspNetData from "devextreme-aspnet-data-nojquery";
import GroupDetailView from "./GroupDetailView";
import useApiPost from "../../CustomComponents/UseApiPost";
import GroupRowDrag from "./GroupRowDrag";
import EditRowDragging from "./EditRowDragging";
import { Template } from "devextreme-react";

const useStyles = makeStyles({
  completedIcon: {
    color: "green !important",
  },
});
const colourStyles = {
  option: (styles, { data, isDisabled, isFocused, isSelected }) => {
    // const color = chroma(data.color);
    return {
      ...styles,
      backgroundColor: isFocused ? "#0096fb" : "white",
      color: isFocused ? "#fff" : "black",
    };
  },
};

const steps = ["Source", "Control", "Validation", "Group", "Review", "Save"];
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
  // UploadPicture: "",
};
const EditData = {
  TemplateName: "new template",
  Source: { value: 2, label: "FBD" },
  EquipmentName: { value: 2, label: "RMG" },
  ChangeControlNumber: "new",
  EditTemplate: [
    {
      TagId: 1,
      TagName: "speed",
      TagAddress: "001",
      DataType: "Int",
      Value: 50,
    },
  ],
  TemplateProperties: [
    {
      TagId: 1,
      TagName: "speed",
      TagAddress: "001",
      DataType: "Int",
      ControlType: { value: 2, label: "Decimal Input" },
      value: 1,
      label: "Decimal Input",
      TemplateName: "",
      Source: "",
      controlType: "",
      UnitofMeasure: "new",
      DecimalPlaces: "12",
      Maximumvalue: "23",
      MinimumValue: "23",
      DropText: "121",
      DropValue: "ada",
      TrueText: "sds",
      TrueValues: "sd",
      FalseText: "sd",
      FalseValues: "sd",
      DetailInputType: "sd",
      Ccno: "sd",
      isChecked: false,
      Description: "sd",
      AgreetoTerms: false,
    },
    {
      TagId: 1,
      TagName: "speed",
      TagAddress: "001",
      DataType: "Int",
      ControlType: { value: 2, label: "Decimal Input" },
      value: 1,
      label: "Decimal Input",
      TemplateName: "",
      Source: "",
      controlType: "",
      UnitofMeasure: "new",
      DecimalPlaces: "12",
      Maximumvalue: "23",
      MinimumValue: "23",
      DropText: "",
      DropValue: "",
      TrueText: "",
      TrueValues: "",
      FalseText: "",
      FalseValues: "",
      DetailInputType: "",
      Ccno: "",
      isChecked: false,
      Description: "",
      AgreetoTerms: false,
    },
  ],

  tags: [
    {
      tagId: 1,
      tagName: "speed",
      tagAddress: "001",
      dataType: "Int",
      controlType: { value: 2, label: "Decimal" },
      properties: {
        UnitofMeasure: "new data",
        DecimalPlaces: "12",
        DropText: "212",
        DropValue: "12",
        Maximumvalue: "23",
        MinimumValue: "12",
        TrueText: "test",
        TrueValues: "1",
        FalseText: "test",
        FalseValues: "2",
      },
    },
    {
      tagId: 2,
      tagName: "Current",
      tagAddress: "002",
      dataType: "Int",
      controlType: { value: 2, label: "Decimal" },
      properties: {
        UnitofMeasure: "new data",
        DecimalPlaces: "12",
        DropText: "212",
        DropValue: "12",
        Maximumvalue: "23",
        MinimumValue: "12",
        TrueText: "test",
        TrueValues: "1",
        FalseText: "test",
        FalseValues: "2",
      },
    },
    {
      tagId: 3,
      tagName: "Other",
      tagAddress: "003",
      dataType: "Int",
      controlType: { value: 2, label: "Decimal" },
      properties: {
        UnitofMeasure: "new data",
        DecimalPlaces: "12",
        DropText: "212",
        DropValue: "12",
        Maximumvalue: "23",
        MinimumValue: "12",
        TrueText: "test",
        TrueValues: "1",
        FalseText: "test",
        FalseValues: "2",
      },
    },
  ],
  GroupingData:[

  ]
};
const EditRecipeTemplate = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [ActiveStep, setActiveStep] = useState(0);
  const [isChecked, setIsChecked] = useState(false);
  const [GroupChecked, setGroupChecked] = useState(false);
  const [tagSelection, SettagSelction] = useState(false);
  const [AddGroup, setAddGroup] = useState(0);
  const classes = useStyles();
  const [selectedSource, setSelectedSource] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);

  const [sources, setSources] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [apiTagsList, setApiTagsList] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedTagsData, setSelectedTagsData] = useState([]);
  const [ControlTypeValue, setControlTypeValue] = useState(0);
  const [selectedControlTypes, setSelectedControlTypes] = useState({});
  const [AddPropeties, setAddPropeties] = useState("");
  console.log(AddPropeties, "AddPropeties");
  const dispatch = useDispatch();

  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    errors,
    setFieldValue,
    setValues,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: TagSelectionValidationSchema,
    onSubmit: (values) => {
      //console.log(values);
    },
  });

  const columns = [
    { field: "TagId", headerName: "Tag Id", flex: 1 },
    {
      field: "TagName",
      headerName: "Tag Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "TagAddress", headerName: "Tag Address", flex: 1 },
    { field: "DataType", headerName: "Data Type", flex: 1 },
  ];
  const getRowId = (row) => row.TagId;
  const TemplateId = useSelector((state) => state.RMS.TemplateId);
// const { error: EiditError, data: EditData } = UseApi(`/api/Template/${TemplateId}`);
//   const EditRowData =EditData?.ObjectResult;
  // Dragged data
  const GroupDragRowData = useSelector((state) => state.RMS.GroupRowData);
  console.log(JSON.stringify(GroupDragRowData), "GroupDragRowData");
  const selectedControlTypes1 = useSelector(
    (state) => state.RMS.RecipeTemplate.controlTypes
  );
  useEffect(() => {
    // dispatch(AddEditRowData(EditRowData))
  
  }, [TemplateId]);

  // Api Calls

  // Tag data
  const { error: Tagerror, data: TagData } = UseApi("SourceMapping/Tags");
  const TagRowData = TagData?.ObjectResult;
  // Source
  const { error: Sourceerror, data: SourceData } = UseApi(
    "SourceMapping/Sources"
  );
  const SourceOptions = SourceData?.ObjectResult.map((item) => ({
    value: item.SourceId,
    label: item.SourceName,
  }));
  // Equipment
  const { error: Equipmenterror, data: EquipmentData } = UseApi("Equipments");
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Control type
  const { error: Controlerror, data: ControlData } = UseApi(
    "SourceMapping/ControlTypes"
  );
  const ControlOptions = ControlData?.ObjectResult?.map((item) => ({
    value: item.ControlTypeId,
    label: item.ControlTypeName,
  }));

  const renderControlTypeSelect = (params) => {
    const handleControlTypeChange = (selectedOption) => {
      // values.controlType = selectedOption;
      setControlTypeValue(selectedOption.value);
      const updatedData = selectedTagsData.map((row) => {
        if (row.TagId === params.row.TagId) {
          setAddPropeties(row.TagId);
          // Assuming each row has an 'id' property
          return {
            ...row,
            controlType: selectedOption,
          };
        }
        return row;
      });
      setValues((prevValues) => ({
        ...prevValues,
        DecimalPlaces: "",
        UnitofMeasure: "",
        Maximumvalue: "",
        MinimumValue: "",
        DropText: "",
        DropValue: "",
        TrueText: "",
        TrueValues: "",
        FalseText: "",
        FalseValues: "",
      }));
      setSelectedTagsData(updatedData);

      dispatch(UpdateSelectedTags(updatedData));
      console.log(selectedTagsData, "selectedTagsData");
      console.log(values.controlType.value, "values.controlType");
    };

    return (
      <Form.Group>
        <Select
          options={ControlOptions}
          onChange={handleControlTypeChange}
          menuPortalTarget={document.body}
          styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
          defaultValue={values.controlType}
        />
      </Form.Group>
    );
  };

  const controlColumns = [
    ...columns,
    {
      field: "controlType",
      headerName: "Control Type",
      flex: 1,
      renderCell: renderControlTypeSelect,
    },
  ];
  const handleSourceChange = (selectedOption) => {
    setFieldValue("Source", selectedOption);
    dispatch(UpdateSource(selectedOption));
  };

  const handleEquipmentChange = (selectedOption) => {
    setFieldValue("equipments", selectedOption);
    SettagSelction(true);
    dispatch({
      type: "RMS/UpdateEquipment",
      payload: selectedOption,
      target: "RecipeTemplate",
    });
  };

  const handleDetailInputType = (selectedOption) => {
    values.DetailInputType = selectedOption;

    handleSubmit();
  };

  const handleInputChange = (selectedOption) => {
    values.InputType = selectedOption;
    handleSubmit();
  };
  const CheckhandleChange = () => {
    setIsChecked(!isChecked);
  };
  const GroupCheckhandleChange = () => {
    setGroupChecked(!GroupChecked);
  };

  const handleStepClick = (stepIndex) => {
    setActiveStep(stepIndex);
  };

  const handleSelectedTagsSubmit = () => {
    // const selectedRowsData = selectedTags.map((id) =>
    //   TagSlectionrows.find((row) => row.id === id)
    // );
    // console.log(selectedRowsData, "Tag selected rows data");

    const selectedRowsData = selectedTags.map((id) =>
      TagRowData.find((row) => row.TagId === id)
    );

    setSelectedTagsData(selectedRowsData);
    SettagSelction(false);
    dispatch(UpdateSelectedTags(selectedRowsData));
  };

  const handleRowSelectionChange = (selectionModel) => {
    setSelectedTags(selectionModel);
  };
  const Addproperties = () => {
    console.log(selectedTagsData, "selectedTagsData1");
    console.log(AddPropeties, "selectedTagsData1"); // Make sure AddPropeties is defined and has the correct value
    const PropertyData = selectedTagsData.map((tag) => {
      if (tag.TagId === AddPropeties) {
        return {
          ...tag,
          values,
        };
      } else {
        return tag; // Return the original tag if the condition is not met
      }
    });
    setSelectedTagsData(PropertyData);
    dispatch(AddPropertyRowData(PropertyData));
    console.log(selectedTagsData, "selectedTagsData");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    // Do whatever you want with the selected file, for example, set it to state
    // For example, if you want to store the file object in the state:
    values.UploadPicture = file;
  };

  // Save Template api
 
console.log(TemplateId,"TemplateId");
  const TemplateBody = {
    TemplateId:TemplateId,
    TemplateName: values?.TemplateName,
    Source: values?.Source.label,
    EquipmentName: values?.equipments.label,
    ChangeControlNumber: values?.Ccno,
    tags: selectedTagsData?.map((Tag) => ({
      tagId: Tag?.TagId,
      tagName: Tag?.TagName,
      tagAddress: Tag?.TagAddress,
      dataType: Tag?.DataType,
      controlType: Tag?.controlType?.value,
      properties: {
        UnitofMeasure: Tag?.values?.UnitofMeasure,
        DecimalPlaces: Tag?.values?.DecimalPlaces,
        DropText: Tag?.values?.DropText,
        DropValue: Tag?.values?.DropValue,
        Maximumvalue: Tag?.values?.Maximumvalue,
        MinimumValue: Tag?.values?.MinimumValue,
        TrueText: Tag?.values?.TrueText,
        TrueValues: Tag?.values?.TrueValues,
        FalseText: Tag?.values?.FalseText,
        FalseValues: Tag?.values?.FalseValues,
        // Add more properties if needed
      },
    })),
    GroupingData: GroupDragRowData.map((Row) => ({
      GroupingId: Row?.targetStatus,
      GroupData: Row?.draggedItem,
    })),
  };

  const { postData, error: Saveerror, data: saveData } = useApiPost();

  const SaveEditTemplate = () => {
    const endpoint = "/api/Template/Edit";
    const body = TemplateBody;
    postData(endpoint, body);
    swal({
      title: "Complete !",
      text: "Template Update Sucessfully!",
      icon: "success",
      timer: 5000,
      buttons: false,
    });
  };
const EditGroupingData= useSelector((state)=>state.RMS.GroupRowData)
console.log( EditData?.tags.length," EditData?.TemplateProperties");
  useEffect(() => {
    setValues((prevValues) => ({
      ...prevValues,
      TemplateName: EditData?.TemplateName,
      Source: EditData?.Source,
      equipments: EditData?.EquipmentName,
      Ccno: EditData?.ChangeControlNumber,
      controlType: EditData?.TemplateProperties[0].ControlType,
      UnitofMeasure: EditData?.TemplateProperties[0].UnitofMeasure,
      
      Maximumvalue: EditData?.TemplateProperties[0].Maximumvalue,
    
      MinimumValue: EditData?.TemplateProperties[0].MinimumValue,
      
      DecimalPlaces: EditData?.TemplateProperties[0].DecimalPlaces,
     
      DropText: EditData?.TemplateProperties[0].DropText,
      DropValue: EditData?.TemplateProperties[0].DropValue,
      TrueText: EditData?.TemplateProperties[0].TrueText,
      TrueValues: EditData?.TemplateProperties[0].TrueValues,
      FalseText: EditData?.TemplateProperties[0].FalseText,
      FalseValues: EditData?.TemplateProperties[0].FalseValues,
    }));
    dispatch(UpdateSelectedTags(EditData?.EditTemplate));
    setSelectedTagsData(EditData?.EditTemplate);
     setAddGroup(EditData?.tags.length)
     setControlTypeValue(EditData?.TemplateProperties[0].ControlType.value)
    console.log(values, "TemplateBodyvalues");
  }, [TemplateId]);

  const TableWidth = ControlTypeValue != 0 ? "70%" : "100%";
  console.log(TableWidth, "TableWidth");
  console.log(values.controlType, "");

  return (
    <Box marginLeft="20px">
      <Form.Group
        className="mb-2"
        style={{ display: "flex", marginTop: "-6%", marginLeft: "22%" }}
      >
        <Form.Label className="lblHdrclass required">Template Name</Form.Label>
        <Col sm="5" style={{ marginTop: "-1%" }}>
          <Form.Control
            width="50%"
            type="text"
            name="TemplateName"
            placeholder="Template Name"
            autoComplete="off"
            value={values.TemplateName}
            onChange={handleChange}
          />
          {errors.TemplateName ? (
            <div
              style={{
                color: "red",
                paddingBottom: 10,
                fontWeight: "500",
              }}
            >
              {errors.TemplateName}
            </div>
          ) : (
            ""
          )}
        </Col>
      </Form.Group>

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
          style={{ color: "black" }}
        >
          <Modal.Header closeButton>
            <Modal.Title id="contained-modal-title-vcenter">
              Tag Selection
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ color: "black" }}>
            <Box margin="10px" width="15%">
              <Form.Control
                type="text"
                name="Search"
                autoComplete="off"
                maxLength={30}
                placeholder="Search"
                width="15%"
                margin="20px"
                // value={this.state.MaterialName}
                // onChange={this.handleChange}
                // onKeyUp={this.handleValidate}
              ></Form.Control>
            </Box>

            <div style={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={TagRowData}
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
                    onBlur={handleBlur("Source")}
                    placeholder="Select Source"
                    styles={colourStyles}
                  />
                  {errors.Source ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Source}
                    </div>
                  ) : (
                    ""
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
                    onBlur={handleBlur("equipments")}
                    placeholder="Select Equipment"
                    styles={colourStyles}
                  />
                  {errors.equipments ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.equipments}
                    </div>
                  ) : (
                    ""
                  )}
                </Form.Group>
                <Form.Group as={Row}>
                  <Form.Label className="lblHdrclass required">
                    Change Control No
                  </Form.Label>

                  <Form.Control
                    style={{ marginLeft: "10px", width: "97%" }}
                    type="RecipeName"
                    name="Ccno"
                    placeholder="Change Control Number"
                    autoComplete="off"
                    styles={colourStyles}
                    value={values.Ccno}
                    onChange={handleChange}
                  />
                  {errors.Ccno ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Ccno}
                    </div>
                  ) : (
                    ""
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
                  {values.equipments.length != 0 && (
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
                    columns={columns}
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
                  onClick={() => {
                    setActiveStep(1);
                  }}
                >
                  Next
                </Button>
              </Box>
            </Box>
          )}
          {/* Control And Validation */}
          {ActiveStep == 1 || ActiveStep === 2 ? (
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
                  <h5 style={{ color: "#70d8bd" }}>Selected Tags</h5>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    marginTop="-70px"
                    marginRight="70px"
                    position="relative"
                  ></Box>

                  <Box display="flex" justifyContent="end" marginRight="32%">
                    <Header
                      subtitle="List View"
                      style={{ margin: "0 10px 0 10px" }}
                    />
                    <Form.Check
                      type="switch"
                      style={{ margin: "7px" }}
                      id="custom-switch"
                      checked={isChecked}
                      onChange={CheckhandleChange}
                    />

                    <Header
                      subtitle="Detail View"
                      style={{ margin: "0 10px 0 10px" }}
                    />
                  </Box>
                  {isChecked ? (
                    <>
                      <Box height="50vh" overflow="auto">
                        {selectedTagsData.map((Row) => (
                          <DeatilView BgColor="#70d8bd" TagId="1" data={Row} />
                        ))}
                        {/* <DeatilView BgColor="#70d8bd" TagId="1" />
                        <DeatilView BgColor="orange" TagId="2" />
                        <DeatilView BgColor="Red" TagId="3" />
                        <DeatilView BgColor="grey" TagId="4" /> */}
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
                            Validate
                          </Button>
                          <Button style={{ margin: "10px" }}>
                            Skip Review{" "}
                          </Button>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(3);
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
                            getRowId={(row) => row.TagId} // Adjust this to your actual row id property
                            disableSelectionOnClick
                          />
                        </div>
                        {ControlTypeValue != 0 && (
                          <>
                            <Box
                              display="block"
                              alignItems="baseline"
                              gap={10}
                              width="30%"
                              className="ScrollContainer3"
                            >
                              <Form
                                onSubmit={handleSubmit}
                                style={{ marginBottom: "20px" }}
                              >
                                <Header subtitle="Properties" />
                                <hr />
                                {ControlTypeValue && ControlTypeValue === 1 && (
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
                                        onChange={handleChange}
                                        maxLength={30}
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
                                        type="text"
                                        name="DecimalPlaces"
                                        placeholder="Enter Number of Decimal Places"
                                        value={values.DecimalPlaces}
                                        autoComplete="off"
                                        onChange={handleChange}
                                        maxLength={30}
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
                                        onChange={handleChange}
                                        maxLength={30}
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
                                        onChange={handleChange}
                                        maxLength={30}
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
                                  </>
                                )}

                                {ControlTypeValue && ControlTypeValue === 2 && (
                                  <>
                                    <Box
                                      display="flex"
                                      justifyContent="space-between"
                                      gap={10}
                                      marginRight={10}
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
                                          value={values.DropText}
                                          autoComplete="off"
                                          onChange={handleChange}
                                          maxLength={30}
                                        />
                                        {errors.DropText && (
                                          <div
                                            style={{
                                              color: "red",
                                              paddingBottom: 10,
                                              fontWeight: "500",
                                            }}
                                          >
                                            {errors.DropText}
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
                                          name="DropValue"
                                          placeholder="Enter your Value"
                                          value={values.DropValue}
                                          autoComplete="off"
                                          onChange={handleChange}
                                          maxLength={30}
                                        />
                                        {errors.DropValue && (
                                          <div
                                            style={{
                                              color: "red",
                                              paddingBottom: 10,
                                              fontWeight: "500",
                                            }}
                                          >
                                            {errors.DropValue}
                                          </div>
                                        )}
                                      </Form.Group>
                                    </Box>
                                    <Box
                                      display="flex"
                                      justifyContent="end"
                                      gap={2}
                                      marginRight="10px"
                                    >
                                      <AddCircleIcon
                                        style={{ color: "green" }}
                                      />
                                      <DeleteIcon style={{ color: "red" }} />
                                    </Box>
                                  </>
                                )}
                                {ControlTypeValue && ControlTypeValue === 3 && (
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                  </>
                                )}

                                {/* <Form.Group as={Row} >
                              <Form.Label className="lblHdrclass required">
                                Date of Record
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="date"
                                name="DateofRecord"
                                placeholder="Select date of record"
                                value={values.DateofRecord}
                                autoComplete="off"
                                onChange={handleChange}
                                maxLength={30}
                              />
                            </Form.Group>
                            <Form.Group as={Row} >
                              <Form.Label className="lblHdrclass required">
                                Input Type
                              </Form.Label>

                              <Select
                                placeholder="Select your input type"
                                options={ControlOptions}
                                onChange={handleDetailInputType}
                                styles={colourStyles}
                              />
                            </Form.Group>
                            <Form.Group as={Row} >
                              <Form.Label className="lblHdrclass required">
                                Description
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="Description"
                                placeholder="Enter your description"
                                value={values.Description}
                                autoComplete="off"
                                onChange={handleChange}
                                maxLength={30}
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
                            <Form.Group as={Row} >
                              <div
                                className="form-check"
                                style={{
                                  marginLeft: "12px",
                                  fontSize: "14px",
                                  marginTop: "10px",
                                }}
                              >
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  id="exampleCheck1"
                                  checked={values.AgreetoTerms} // Use checked instead of value for checkbox
                                  onChange={handleChange} // Use handleChange to update Formik state
                                  name="AgreetoTerms" // Specify the name of the field
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="exampleCheck1" // Use htmlFor instead of for for label
                                >
                                  I agree to the terms and conditions
                                </label>
                              </div>
                              {errors.AgreetoTerms && (
                                <div
                                  style={{
                                    color: "red",
                                    paddingBottom: 10,
                                    fontWeight: "500",
                                  }}
                                >
                                  {errors.AgreetoTerms}
                                </div>
                              )}
                            </Form.Group>

                            <Form.Group as={Row} controlId="UploadPicture">
                              <Form.Label className="lblHdrclass required">
                                Upload Picture
                              </Form.Label>
                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="file"
                                name="UploadPicture"
                                onChange={(e) => handleFileChange(e)}
                              />
                            </Form.Group> */}
                              </Form>
                            </Box>
                          </>
                        )}
                      </Box>
                      <Box>
                        <ButtonToolbar style={{ float: "right" }}>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              Addproperties();
                              setActiveStep(2);
                            }}
                          >
                            Validate
                          </Button>
                          <Button style={{ margin: "10px" }}>
                            Skip Review{" "}
                          </Button>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(3);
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
                      defaultValue={selectedSource}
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
                      defaultValue={selectedEquipment}
                      isDisabled
                    />
                  </Form.Group>
                </Box>

                <Box height="54vh">
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    marginTop="-70px"
                    marginRight="70px"
                    position="relative"
                  ></Box>

                  <Box display="flex" justifyContent="end" marginRight="32%">
                    <Header
                      subtitle="List View"
                      style={{ margin: "0 10px 0 10px" }}
                    />
                    <Form.Check
                      type="switch"
                      style={{ margin: "7px" }}
                      id="custom-switch"
                      checked={GroupChecked}
                      onChange={GroupCheckhandleChange}
                    />

                    <Header
                      subtitle="Detail View"
                      style={{ margin: "0 10px 0 10px" }}
                    />
                    {GroupChecked && (
                      <Button
                        variant="success"
                        onClick={() => setAddGroup(AddGroup + 1)}
                        style={{
                          position: "absolute",
                          width: "100px",
                          height: "40px",
                          alignItems: "center",
                          marginRight: "-20%",
                        }}
                      >
                        Add group
                      </Button>
                    )}
                  </Box>
                  {GroupChecked ? (
                    <>
                      <Box
                        className="ScrollContainer3"
                        border="1px dotted"
                        padding="10px"
                        marginTop="30px"
                      >
                        <EditRowDragging AddGroup={AddGroup} />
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
                              setActiveStep(4);
                            }}
                          >
                            Next
                          </Button>
                        </ButtonToolbar>
                      </Box>
                    </>
                  ) : (
                    <Box>
                      <Box
                        display="flex"
                        gap="10px"
                        height="50Vh"
                        width="100%"
                        marginTop="10px"
                      >
                        <DataGrid
                          rows={selectedTagsData}
                          pageSize={5}
                          getRowId={getRowId}
                          disableSelectionOnClick
                          columns={controlColumns}
                        />
                        {ControlTypeValue.length != 0 && (
                          <>
                            <Box
                              display="block"
                              alignItems="baseline"
                              gap={10}
                              width="30%"
                            >
                              <Form
                                onSubmit={handleSubmit}
                                style={{ marginBottom: "20px" }}
                                className="ScrollContainer3"
                              >
                                <Header subtitle="Properties" />
                                <hr />
                                {ControlTypeValue && ControlTypeValue === 1 && (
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
                                        onChange={handleChange}
                                        maxLength={30}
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
                                        type="text"
                                        name="DecimalPlaces"
                                        placeholder="Enter Number of Decimal Places"
                                        value={values.DecimalPlaces}
                                        autoComplete="off"
                                        onChange={handleChange}
                                        maxLength={30}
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
                                        onChange={handleChange}
                                        maxLength={30}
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
                                        onChange={handleChange}
                                        maxLength={30}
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
                                  </>
                                )}

                                {ControlTypeValue && ControlTypeValue === 2 && (
                                  <>
                                    <Box
                                      display="flex"
                                      justifyContent="space-between"
                                      gap={10}
                                      marginRight={10}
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
                                          value={values.DropText}
                                          autoComplete="off"
                                          onChange={handleChange}
                                          maxLength={30}
                                        />
                                        {errors.DropText && (
                                          <div
                                            style={{
                                              color: "red",
                                              paddingBottom: 10,
                                              fontWeight: "500",
                                            }}
                                          >
                                            {errors.DropText}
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
                                          name="DropValue"
                                          placeholder="Enter your Value"
                                          value={values.DropValue}
                                          autoComplete="off"
                                          onChange={handleChange}
                                          maxLength={30}
                                        />
                                        {errors.DropValue && (
                                          <div
                                            style={{
                                              color: "red",
                                              paddingBottom: 10,
                                              fontWeight: "500",
                                            }}
                                          >
                                            {errors.DropValue}
                                          </div>
                                        )}
                                      </Form.Group>
                                    </Box>
                                    <Box
                                      display="flex"
                                      justifyContent="end"
                                      gap={2}
                                      marginRight="10px"
                                    >
                                      <AddCircleIcon
                                        style={{ color: "green" }}
                                      />
                                      <DeleteIcon style={{ color: "red" }} />
                                    </Box>
                                  </>
                                )}
                                {ControlTypeValue && ControlTypeValue === 3 && (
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                          onChange={handleChange}
                                          maxLength={30}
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
                                  </>
                                )}

                                {/* <Form.Group as={Row} >
                              <Form.Label className="lblHdrclass required">
                                Date of Record
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="date"
                                name="DateofRecord"
                                placeholder="Select date of record"
                                value={values.DateofRecord}
                                autoComplete="off"
                                onChange={handleChange}
                                maxLength={30}
                              />
                            </Form.Group>
                            <Form.Group as={Row} >
                              <Form.Label className="lblHdrclass required">
                                Input Type
                              </Form.Label>

                              <Select
                                placeholder="Select your input type"
                                options={ControlOptions}
                                onChange={handleDetailInputType}
                                styles={colourStyles}
                              />
                            </Form.Group>
                            <Form.Group as={Row} >
                              <Form.Label className="lblHdrclass required">
                                Description
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="Description"
                                placeholder="Enter your description"
                                value={values.Description}
                                autoComplete="off"
                                onChange={handleChange}
                                maxLength={30}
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
                            <Form.Group as={Row} >
                              <div
                                className="form-check"
                                style={{
                                  marginLeft: "12px",
                                  fontSize: "14px",
                                  marginTop: "10px",
                                }}
                              >
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  id="exampleCheck1"
                                  checked={values.AgreetoTerms} // Use checked instead of value for checkbox
                                  onChange={handleChange} // Use handleChange to update Formik state
                                  name="AgreetoTerms" // Specify the name of the field
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="exampleCheck1" // Use htmlFor instead of for for label
                                >
                                  I agree to the terms and conditions
                                </label>
                              </div>
                              {errors.AgreetoTerms && (
                                <div
                                  style={{
                                    color: "red",
                                    paddingBottom: 10,
                                    fontWeight: "500",
                                  }}
                                >
                                  {errors.AgreetoTerms}
                                </div>
                              )}
                            </Form.Group>

                            <Form.Group as={Row} controlId="UploadPicture">
                              <Form.Label className="lblHdrclass required">
                                Upload Picture
                              </Form.Label>
                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="file"
                                name="UploadPicture"
                                onChange={(e) => handleFileChange(e)}
                              />
                            </Form.Group> */}
                              </Form>
                            </Box>
                          </>
                        )}
                      </Box>
                      <Box>
                        <ButtonToolbar style={{ float: "right" }}>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(4);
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
          )}
          {/* Review */}
          {ActiveStep === 4 && (
            <Box marginTop="20px">
              <Box
                display="flex"
                alignItems="baseline"
                gap={10}
                marginBottom="20px"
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
                    defaultValue={selectedSource}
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
                    defaultValue={selectedEquipment}
                    isDisabled
                  />
                </Form.Group>
                {/* <Box
                  display="flex"
                  justifyContent="end"
                  marginRight="32%"
                  width="1000px"
                  position="absolute"
                  marginTop="35px"
                >
                  <Header
                    subtitle="List View"
                    style={{ margin: "0 10px 0 10px" }}
                  />
                  <Form.Check
                    type="switch"
                    style={{ margin: "7px" }}
                    id="custom-switch"
                    checked={isChecked}
                    onChange={handleChange}
                  />

                  <Header
                    subtitle="Detail View"
                    style={{ margin: "0 10px 0 10px" }}
                  />
                </Box> */}
              </Box>
              <Box className="ScrollContainer3">
                {selectedTagsData.map((Row) => (
                  <DeatilView BgColor="#70d8bd" TagId="1" data={Row} />
                ))}
                {/* <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" /> */}
              </Box>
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
                      SaveEditTemplate();
                      setTimeout(()=>{
                        setActiveStep(0);
                      },[200])
                    }}
                  >
                  Update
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
