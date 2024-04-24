import { Box, FormControl, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";

import Header from "../../components/Header";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { useEffect, useState } from "react";
import { Form, Row, Col, Button, ButtonToolbar } from "react-bootstrap";
import Select from "react-select";
import DeatilView from "./DeatilView";
import { makeStyles } from "@mui/styles";
import Modal from "react-bootstrap/Modal";

import swal from "sweetalert";
import { useDispatch, useSelector } from "react-redux";
import {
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
  Source: [],
  equipments: [],
  UnitofMeasure:"",
  Maximumvalue:"",
  Minimumvalue:'',
  Ccno: "",
  isChecked: false,
  Description: "",
 
};

const TagSelection = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [ActiveStep, setActiveStep] = useState(0);
  const [isChecked, setIsChecked] = useState(false);
  const [tagSelection, SettagSelction] = useState(false);
  const classes = useStyles();
  const [selectedSource, setSelectedSource] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [sources, setSources] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [apiTagsList, setApiTagsList] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedTagsData, setSelectedTagsData] = useState([]);
  const [CCNumber, setCCNumber] = useState("");
  const [selectedControlTypes, setSelectedControlTypes] = useState({});
  const dispatch = useDispatch();

  const { values, handleBlur, handleChange, handleSubmit, errors } = useFormik({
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

  const TagSlectionrows = [
    {
      id: 1,
      TemplateId: 1,
      TemplateName: "Blender Speed",
      SourceName: "T001",
      Base: "int",
      Version: "1",
    },
    {
      id: 2,
      TemplateId: 2,
      TemplateName: "RMG Speed",
      SourceName: "T002",
      Base: "int",
      Version: "1",
    },
    {
      id: 3,
      TemplateId: 3,
      TemplateName: "Blender Current",
      SourceName: "T003",
      Base: "int",
      Version: "3",
    },
    {
      id: 4,
      TemplateId: 4,
      TemplateName: "RMG Current",
      SourceName: "T004",
      Base: "int",
      Version: "3",
    },
  ];

  const selectedControlTypes1 = useSelector(
    (state) => state.RMS.RecipeTemplate.controlTypes
  );
  useEffect(() => {
    setSelectedControlTypes(selectedControlTypes1);
    console.log("Found List View control type update");
  }, [selectedControlTypes1]);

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
      setSelectedControlTypes((prevState) => {
        const updatedState = {
          ...prevState,
          [params.id]: selectedOption,
        };

        values.Controler = updatedState;
        console.log("Selected Control Types:", updatedState);

        dispatch(UpdateControlTypes(updatedState));
        return updatedState;
      });
    };

    return (
      <Form.Group>
        <Select
          options={ControlOptions}
          onChange={handleControlTypeChange}
          menuPortalTarget={document.body}
        styles={{ menuPortal: base => ({ ...base, zIndex: 9999 }) }}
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
    values.Source = selectedOption;
    dispatch(UpdateSource(selectedOption));
    handleSubmit();
  };

  const handleEquipmentChange = (selectedOption) => {
    values.equipments = selectedOption;
    SettagSelction(true);
    dispatch({
      type: "RMS/UpdateEquipment",
      payload: selectedOption,
      target: "RecipeTemplate",
    });
    handleSubmit();
  };
  const handleInputChange = (selectedOption) => {
   
    values.InputType = selectedOption;
    handleSubmit();
  };
  const CheckhandleChange = () => {
    setIsChecked(!isChecked);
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
  const Addproperties = ()=>{
    const PropertyData = selectedTagsData.map((tag) => {
      return {
        ...tag,
       values
      };
    });
    setSelectedTagsData(PropertyData)
  }
  console.log(errors, "errors");
  console.log(values, "errors");
  return (
    <Box marginLeft="20px">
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
                onSelectionModelChange={handleRowSelectionChange}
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
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Source
                  </Form.Label>

                  <Select
                    options={SourceOptions}
                    onChange={handleSourceChange}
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
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Equipment
                  </Form.Label>

                  <Select
                    options={EquipmentOptions}
                    onChange={handleEquipmentChange}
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
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Change Control No
                  </Form.Label>

                  {/* <Select
                    // options={this.state.SamMethodOptions}
                    // onChange={this.SamplingMethodhandleChange}
                    placeholder="CC NO"
                    styles={colourStyles}
                    // defaultValue={this.state.SamMethodOptions[0]}
                    isDisabled
                  /> */}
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
                <h5 style={{ color: "#70d8bd" }}>Selected Tags</h5>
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
                    if (
                      values.Source.length != 0 &&
                      values.equipments.length != 0
                    ) {
                      setActiveStep(1);
                    }
                    handleSubmit();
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
                  <Form.Group as={Row} controlId="SamplingMethod">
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
                  <Form.Group as={Row} controlId="SamplingMethod">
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
                      <Box display="flex" gap="10px" height="50Vh" width="100%">
                        <div style={{ height: 300, width: "70%" }}>
                          <DataGrid
                            rows={selectedTagsData}
                            columns={controlColumns}
                            pageSize={5}
                            getRowId={getRowId}
                            disableSelectionOnClick
                          />
                        </div>
                        <Box
                          display="block"
                          alignItems="baseline"
                          gap={10}
                          width="30%"
                        >
                          <Form onSubmit={handleSubmit} style={{height:'50vh'}}>
                            <Header subtitle="Properties" />
                            <hr />
                            <Form.Group as={Row} controlId="SamplingMethod">
                              <Form.Label className="lblHdrclass required">
                                Description
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="Description"
                                placeholder="Description"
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
                            <Form.Group as={Row} controlId="SamplingMethod">
                              <Form.Label className="lblHdrclass required">
                                Unit of Measure
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="UnitofMeasure"
                                placeholder="Description"
                                value={values.UnitofMeasure}
                                autoComplete="off"
                                onChange={handleChange}
                                maxLength={30}
                              />
                              {errors.UnitofMeasure ? (
                                <div
                                  style={{
                                    color: "red",
                                    paddingBottom: 10,
                                    fontWeight: "500",
                                  }}
                                >
                                  {errors.UnitofMeasure}
                                </div>
                              ) : (
                                ""
                              )}
                            </Form.Group>
                            <Form.Group as={Row} controlId="SamplingMethod">
                              <Form.Label className="lblHdrclass required">
                              Maximum value
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="Maximumvalue"
                                placeholder="Maximum value"
                                value={values.Maximumvalue}
                                autoComplete="off"
                                onChange={handleChange}
                                maxLength={30}
                              />
                              {errors.Maximumvalue ? (
                                <div
                                  style={{
                                    color: "red",
                                    paddingBottom: 10,
                                    fontWeight: "500",
                                  }}
                                >
                                  {errors.Maximumvalue}
                                </div>
                              ) : (
                                ""
                              )}
                            </Form.Group>
                            <Form.Group as={Row} controlId="SamplingMethod">
                              <Form.Label className="lblHdrclass required">
                                Minumu value
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="Minimumvalue"
                                placeholder="Description"
                                value={values.Minimumvalue}
                                autoComplete="off"
                                onChange={handleChange}
                                maxLength={30}
                              />
                              {errors.Minimumvalue ? (
                                <div
                                  style={{
                                    color: "red",
                                    paddingBottom: 10,
                                    fontWeight: "500",
                                  }}
                                >
                                  {errors.Minimumvalue}
                                </div>
                              ) : (
                                ""
                              )}
                            </Form.Group>
                           
                          </Form>
                        </Box>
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
                              if(errors.Description && errors.InputType ==""){
                                setActiveStep(3);
                              }
                              Addproperties();
                              handleSubmit();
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
                  <Form.Group as={Row} controlId="SamplingMethod">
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
                  <Form.Group as={Row} controlId="SamplingMethod">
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
                </Box>

                <Box height="57vh">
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
                      onChange={handleChange}
                    />

                    <Header
                      subtitle="Detail View"
                      style={{ margin: "0 10px 0 10px" }}
                    />
                    {isChecked && (
                      <Button
                        variant="success"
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
                  {isChecked ? (
                    <>
                      <Box height="50vh" overflow="auto" border="1px doted">
                        <Header subtitle="Group 1" />

                        <DataGrid rows={TagSlectionrows} columns={columns} />
                        <Header subtitle="Group 2" />
                        <DataGrid rows={TagSlectionrows} columns={columns} />
                        <Header subtitle="UnGrouped" />
                        <DataGrid rows={TagSlectionrows} columns={columns} />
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
                      <Box display="flex" gap="10px" height="50Vh" width="100%">
                        <DataGrid
                          rows={TagSlectionrows}
                          columns={controlColumns}
                        />
                        <Box
                          display="block"
                          alignItems="baseline"
                          gap={10}
                          width="30%"
                        >
                          <Form>
                            <Header subtitle="Properties" />
                            <hr />
                            <Form.Group as={Row} controlId="SamplingMethod">
                              <Form.Label className="lblHdrclass required">
                                Description
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="Description"
                                placeholder="Description"
                                value="Blender Speed"
                                autoComplete="off"
                                maxLength={30}
                              />
                            </Form.Group>
                            <Form.Group as={Row} controlId="SamplingMethod">
                              <Form.Label className="lblHdrclass required">
                                Input Type
                              </Form.Label>

                              <Select
                                // options={this.state.SamMethodOptions}
                                // onChange={this.SamplingMethodhandleChange}
                                placeholder="Source Type"
                                styles={colourStyles}
                                // defaultValue={this.state.SamMethodOptions[0]}
                                isDisabled
                              />
                            </Form.Group>
                            <Form.Group as={Row} controlId="SamplingMethod">
                              <Form.Label className="lblHdrclass required">
                                Group Name
                              </Form.Label>

                              <Form.Control
                                style={{ marginLeft: "10px" }}
                                type="text"
                                name="Group Name"
                                placeholder="Group Name"
                                autoComplete="off"
                                maxLength={30}
                              />
                            </Form.Group>
                          </Form>
                        </Box>
                      </Box>
                      <Box>
                        <ButtonToolbar style={{ float: "right" }}>
                          <Button
                            style={{ margin: "10px" }}
                            onClick={() => {
                              setActiveStep(5);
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
          {ActiveStep === 5 && (
            <Box marginTop="20px">
              <Box
                display="flex"
                alignItems="baseline"
                gap={10}
                marginBottom="20px"
              >
                <Form.Group as={Row} controlId="SamplingMethod">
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
                <Form.Group as={Row} controlId="SamplingMethod">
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
                <Box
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
                </Box>
              </Box>
              <Box className="ScrollContainer1">
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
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
                      swal({
                        title: "Complete !",
                        text: "Template Created Sucessfully!",
                        icon: "success",
                        timer: 5000,
                        buttons: false,
                      });
                    }}
                  >
                    Save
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
