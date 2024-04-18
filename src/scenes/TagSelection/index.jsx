import { Box, FormControl, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataTeam } from "../../data/mockData";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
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
import swal from 'sweetalert';
import { useDispatch } from "react-redux";
import { UpdateCCNumber, UpdateControlTypes, UpdateEquipment, UpdateSelectedTags, UpdateSource } from "../../Features/RecipeSlice";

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
      backgroundColor: isFocused ? "#0096fb" : null,
      color: isFocused ? "#fff" : null,
    };
  },
};

const steps = ["Source", "Control", "Validation", "Group", "Review", "Save"];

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
  const columns = [
    { field: "TemplateId", headerName: "Tag Section", flex: 1 },
    {
      field: "TemplateName",
      headerName: "Tag Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "SourceName", headerName: "Tag Address", flex: 1 },
    { field: "Base", headerName: "Data Type", flex: 1 },
  ];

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
  const rows = [
    {
      id: 1,
      TemplateId: 1,
      TemplateName: "Template 1",
      SourceName: "RetroN21",
      Base: "Template 1",
      Version: "1",
    },
    {
      id: 2,
      TemplateId: 2,
      TemplateName: "Template 2",
      SourceName: "RetroN21",
      Base: "Template 2",
      Version: "1",
    },
    {
      id: 3,
      TemplateId: 3,
      TemplateName: "Template 3",
      SourceName: "RetroN21",
      Base: "Template 1",
      Version: "3",
    },
  ];

  const controlOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
    // Add more options as needed
  ];



  // Function to render Select component in a cell
  const renderControlTypeSelect = (params) => {
    //console.log(params, "Params of renderControlTypeSelect");
    //const selectedOption = controlOptions.find(option => option.value === params.value);

    // Function to handle control type change
    const handleControlTypeChange = (selectedOption) => {
      setSelectedControlTypes(prevState => {
        const updatedState = {
          ...prevState,
          [params.id]: selectedOption, // Store selected control type for the row ID
        };
        console.log('Selected Control Types:', updatedState); // Log the updated state
        dispatch(UpdateControlTypes(updatedState));
        return updatedState; // Return the updated state, used return as stateUpdate is async
      });
    };

    return (
      <Select
        options={controlOptions}
        value={selectedControlTypes[params.id]} // Assuming control type is stored in params.value
        onChange={handleControlTypeChange} // Handle select change
        menuPortalTarget={document.body} // Ensure dropdown menu is rendered outside the DataGrid row
        styles={{ menuPortal: base => ({ ...base, zIndex: 9999 }) }} // Ensure dropdown is on top
      />
    );
  };

  // Add "Control Type" column definition to the columns array
  const controlColumns = [
    ...columns,
    {
      field: 'controlType',
      headerName: 'Control Type',
      flex: 1,
      renderCell: renderControlTypeSelect, // Render Select component in cell
    },
  ];

  const Grouprows = [
    {
      Selection: 1,
      TemplateId: 1,
      TemplateName: "Template 1",
      SourceName: "RetroN21", // Assuming this is the correct SourceName
      Base: "1",
    },
    {
      Selection: 1,
      TemplateId: 1,
      TemplateName: "Template 2", // Different TemplateName to avoid duplication
      SourceName: "RetroN22", // Assuming this is the correct SourceName
      Base: "2",
    },
    {
      Selection: 1,
      TemplateId: 1,
      TemplateName: "Template 3", // Different TemplateName to avoid duplication
      SourceName: "RetroN23", // Assuming this is the correct SourceName
      Base: "3",
    },
  ];

  const handleSourceChange = (selectedOption) => {
    setSelectedSource(selectedOption);
    dispatch(UpdateSource(selectedOption));
    //SettagSelction(true);
  };

  const handleEquipmentChange = (selectedOption) => {
    if (selectedSource.length == 0) {
      alert("Please select a source first");
    } else {
      setSelectedEquipment(selectedOption);
      SettagSelction(true);
      dispatch(UpdateEquipment(selectedOption));
    }
  };

  const handleChange = () => {
    setIsChecked(!isChecked);
  };

  const handleStepClick = (stepIndex) => {
    setActiveStep(stepIndex);
  };

  const handleSelectedTagsSubmit = () => {
    
    // Map selectionModel (which contains row IDs) to the actual row objects from tagSelectionRows
    const selectedRowsData = selectedTags.map((id) => TagSlectionrows.find((row) => row.id === id));
    //setSelectedTags(selectionModel); // Update selectedRows state with the new selection
    console.log(selectedRowsData, "Tag selected rows data");
    setSelectedTagsData(selectedRowsData);
    SettagSelction(false);
    dispatch(UpdateSelectedTags(selectedRowsData));
  }

  const handleCCNumberChange = (event) => {
    const { value } = event.target;
    console.log(value, "CC Number");
    setCCNumber(value);
    dispatch(UpdateCCNumber(value));
  }

  // Function to handle row selection changes
  const handleRowSelectionChange = (selectionModel) => {

    setSelectedTags(selectionModel);
  };


  const SourceOptions = [
    { value: "Source1", label: "Source1" },
    { value: "Source2", label: "Source2" },
  ];

  const EquipmentOptions = [{ value: "Equipment1", label: "Equipment1" }];
  console.log(tagSelection, "tagSelection");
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
                rows={TagSlectionrows}
                columns={columns}
                pageSize={5}
                checkboxSelection
                onSelectionModelChange={handleRowSelectionChange} // Pass the handler function to onSelectionModelChange
                selectionModel={selectedTags} // Pass selectedRows state to selectionModel prop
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

        <>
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
                    value={selectedSource}
                  />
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
                    value={selectedEquipment}
                  />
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
                    name="CC No"
                    placeholder="CC No"
                    styles={colourStyles}
                    value={CCNumber}
                    onChange={handleCCNumberChange}
                  />
                </Form.Group>
              </Box>
              <Box height="57vh">
                <h5 style={{ color: "#70d8bd" }}>Selected Tags</h5>
                <div style={{ height: 350, width: "100%" }}>
                  <DataGrid
                    rows={selectedTagsData}
                    columns={columns}
                    pageSize={5}
                  //checkboxSelection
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
                      onChange={handleChange}
                    />

                    <Header
                      subtitle="Detail View"
                      style={{ margin: "0 10px 0 10px" }}
                    />
                  </Box>
                  {isChecked ? (
                    <>
                      <Box height="50vh" overflow="auto">
                        <DeatilView BgColor="#70d8bd" />
                        <DeatilView BgColor="orange" />
                        <DeatilView BgColor="Red" />
                        <DeatilView BgColor="grey" />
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
                            //checkboxSelection
                            disableSelectionOnClick
                          />
                        </div>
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
                                placeholder="Input Type"
                                styles={colourStyles}
                              // defaultValue={this.state.SamMethodOptions[0]}
                              //isDisabled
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
              <Box className="ScrollContainer1" >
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


        </>
      </Box>
    </Box>
  );
};

export default TagSelection;
