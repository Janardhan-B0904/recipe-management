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
      id: 3,
      TemplateId: 3,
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
  const Controlcolumns = [
    { field: "Selection", headerName: "Selection", flex: 1 },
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
    SettagSelction(true);
  };

  const handleEquipmentChange = (selectedOption) => {
    setSelectedEquipment(selectedOption);
  };

  const handleChange = () => {
    setIsChecked(!isChecked);
  };

  const handleStepClick = (stepIndex) => {
    setActiveStep(stepIndex);
  };

  useEffect(() => {
  }, []);
  //const SourceOptions = [{ value: "Source1", label: "Source1" }, { value: "Source2", label: "Source2" }];


  const SourceOptions = [
    { value: "Source1", label: "Source1" }];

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
                    options={sources}
                    onChange={handleSourceChange}
                    placeholder="Select Source"
                    styles={colourStyles}
                  />
                </Form.Group>
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Equipment
                  </Form.Label>

                  <Select
                    options={equipments}
                    onChange={handleEquipmentChange}
                    placeholder="Select Equipment"
                    styles={colourStyles}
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
                    style={{ marginLeft: '10px', width: "97%" }}
                    type="RecipeName"
                    name="CC No"
                    placeholder="CC No"
                    styles={colourStyles}
                    isDisabled
                  />
                </Form.Group>
              </Box>
              <Box height="63vh">
                <h5 style={{ color: "#70d8bd" }}>Selected Tags</h5>
                <div style={{ height: 400, width: "100%" }}>
                  <DataGrid
                    rows={TagSlectionrows}
                    columns={columns}
                    pageSize={5}
                    checkboxSelection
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

                <Box height="63vh">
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
                      <Box height="63vh" overflow="auto">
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
                      <Box display="flex" gap="10px" height="69Vh" width="100%">
                        <div style={{ height: 400, width: "70%" }}>
                          <DataGrid
                            rows={TagSlectionrows}
                            columns={Controlcolumns}
                            pageSize={5}
                            checkboxSelection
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

                          <Box>
                            <ButtonToolbar style={{ marginLeft: "-8px" }}>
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

                <Box height="63vh">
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
                      <Box height="57vh" overflow="auto" border="1px doted">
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
                      <Box display="flex" gap="10px" height="69Vh" width="100%">
                        <DataGrid rows={TagSlectionrows} columns={Controlcolumns} />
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

                          <Box>
                            <ButtonToolbar style={{ marginLeft: "-8px" }}>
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
              <Box height="60vh" overflow="scroll">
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
                    }}
                  >
                    Save
                  </Button>
                </ButtonToolbar>
              </Box>
            </Box>
          )}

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
              <Box height="68vh" overflow="scroll">
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
                <DeatilView BgColor="#70d8bd" />
              </Box>
            </Box>
          )}
        </>
      </Box>
    </Box>
  );
};

export default TagSelection;
