import { Box, FormControl, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import React, { useState } from "react";
import { Form, Row, Col, Button, ButtonToolbar } from "react-bootstrap";
import PopupState, { bindTrigger, bindMenu } from "material-ui-popup-state";
import AddIcon from "@mui/icons-material/Add";
import { makeStyles, styled } from "@mui/styles";
import IconButton from "@mui/material/IconButton";
import { blue, grey } from "@mui/material/colors";
import { faEllipsisV } from "@fortawesome/free-solid-svg-icons/faEllipsisV";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ReviewsIcon from "@mui/icons-material/Reviews";
import Select from "react-select";
import { Reviews } from "@mui/icons-material";
import GavelIcon from "@mui/icons-material/Gavel";
import swal from "sweetalert";
const useStyles = makeStyles({
  completedIcon: {
    color: "green !important",
  },
});
const BootstrapTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} arrow classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.palette.common.black,
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.black,
  },
}));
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
const RecipeManager = ({ handleStepClickone }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [Create, setCreate] = useState(false);
  const [CreateOne, setCreateOne] = useState(false);
  const [ReviewStatus, setReviewStatus] = useState(false);
  const [ReviewHisyory, setReviewHisyory] = useState(false);

  const classes = useStyles();

  const handleChange = () => {
    setIsChecked(!isChecked);
  };

  const columns = [
    { field: "Status", headerName: "Status" },
    {
      field: "RecipeName",
      headerName: "Recipe Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "Description", headerName: "Description", flex: 1 },
    { field: "ProductName", headerName: "Product Name/Code", flex: 1 },
    { field: "EquipmentName", headerName: "Equipment Name/Id", flex: 1 },
    {
      field: "Action",
      headerName: "Action",
      flex: 1,
      renderCell: (row) => (
        <PopupState variant="popover" popupId="demo-popup-menu">
          {(popupState) => (
            <React.Fragment>
              <ButtonToolbar>
                {" "}
                <BootstrapTooltip title="Menu">
                  <IconButton {...bindTrigger(popupState)}>
                    <FontAwesomeIcon
                      // style={{ color: grey[900]  }}
                      icon={faEllipsisV}
                      variant="contained"
                    />
                  </IconButton>
                </BootstrapTooltip>
              </ButtonToolbar>

              <Menu {...bindMenu(popupState)}>
                <MenuItem onClick={popupState.close}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Add Recipe">
                      <IconButton onClick={()=>{setCreate(true)}}>
                        <AddIcon sx={{ color: blue[500] }} title={"ADD"} />{" "}
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
                <MenuItem onClick={popupState.close}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Review status">
                      <IconButton onClick={()=>{setReviewStatus(true)}}>
                        <ReviewsIcon sx={{ color: blue[500] }} title={"ADD"} />{" "}
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
                <MenuItem onClick={popupState.close}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Review History">
                      <IconButton onClick={()=>{setReviewHisyory(true)}}>
                        <GavelIcon sx={{ color: blue[500] }} title={"ADD"} />{" "}
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
              </Menu>
            </React.Fragment>
          )}
        </PopupState>
      ),
    },
  ];

  const rows = [
    {
      id: 1,
      Status: "Draft",
      RecipeName: "Ibuprofen",
      Description: "Tablet",
      ProductName: "PC001",
      EquipmentName: "RMG",
    },
    {
      id: 2,
      Status: "In-Approval",
      RecipeName: "Iphenac-P",
      Description: "Tablet",
      ProductName: "PC002",
      EquipmentName: "BLENDER",
    },
    {
      id: 3,
      Status: "Approved",
      RecipeName: "Paracetamol",
      Description: "Tablet",
      ProductName: "PC003",
      EquipmentName: "FBD",
    }
  ];
  const Reviewcolumns = [
    { field: "DateTime", headerName: "Date and Time", flex: 1 },
   
    { field: "activity", headerName: "Activity", flex: 1 },
    { field: "UserRole", headerName: "User& Role", flex: 1 },
    { field: "Remarks", headerName: "Remarks", flex: 1 },
  ];
  return (
    <Box margin="20px">
      {Create ? (
        <>
          {CreateOne ? (
            <Box>
              <Box className="ScrollContainer">
                <Box
                  display="grid"
                  gridTemplateColumns="repeat(4, 1fr)"
                  gap={2}
                >
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      Recipe Name
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px", width: "97%" }}
                      type="RecipeName"
                      name="ProductManufactured"
                      placeholder="Azithromycin"
                    />
                  </Form.Group>
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      Description
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px", width: "97%" }}
                      width="90%"
                      type="Description"
                      name="Description"
                      placeholder="Treat bacterial infections"
                    />
                  </Form.Group>
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      Equipment Name /Id
                    </Form.Label>

                    <Select
                      // options={EquipmentOptions}
                      // onChange={handleEquipmentChange}
                      placeholder="RMG001"
                      styles={colourStyles}
                      isDisabled
                    />
                  </Form.Group>
                  <Form.Group as={Row} controlId="SamplingMethod">
                    <Form.Label className="lblHdrclass required">
                      Product Name/Code
                    </Form.Label>

                    <Select
                      // options={this.state.SamMethodOptions}
                      // onChange={this.SamplingMethodhandleChange}
                      placeholder="AZMYN"
                      styles={colourStyles}
                      // defaultValue={this.state.SamMethodOptions[0]}
                      isDisabled
                    />
                  </Form.Group>
                </Box>
                <Box margin="20px">
                  <h4>Group1</h4>
                  <Box border="1px dotted" padding={3}>
                    <Box
                      marginTop="20px"
                      display="flex"
                      justifyContent="space-around"
                      backgroundColor="#70d8bd"
                      borderRadius="10px"
                    >
                      <Box
                        display="grid"
                        gridTemplateColumns="repeat(2, 1fr)"
                        gap={2}
                      >
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Tag Name
                          </Form.Label>
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Tag Address
                          </Form.Label>
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Description
                          </Form.Label>
                        </Form.Group>
                      </Box>

                      <Box>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Input Vlaue
                          </Form.Label>

                          <Form.Control
                            style={{ marginLeft: "10px", width: "97%" }}
                            type="RecipeName"
                            name="ProductManufactured"
                            placeholder="RecipeName"
                          />
                        </Form.Group>
                        <Form.Label className="lblHdrclass required">
                          Range :Min-Max
                        </Form.Label>
                      </Box>
                    </Box>{" "}
                    <Box
                      marginTop="20px"
                      display="flex"
                      justifyContent="space-around"
                      backgroundColor="#70d8bd"
                      borderRadius="10px"
                    >
                      <Box
                        display="grid"
                        gridTemplateColumns="repeat(2, 1fr)"
                        gap={2}
                      >
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Tag Name
                          </Form.Label>
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Tag Address
                          </Form.Label>
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Description
                          </Form.Label>
                        </Form.Group>
                      </Box>

                      <Box>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Input Vlaue
                          </Form.Label>

                          <Form.Check
                            type="switch"
                            // style={{marginTop:"-50px" }}
                            id="custom-switch"
                            // checked={isChecked}
                            // onChange={handleChange}
                          />
                        </Form.Group>
                        <Form.Label className="lblHdrclass required">
                          Write value
                        </Form.Label>
                      </Box>
                    </Box>{" "}
                    <Box
                      marginTop="20px"
                      display="flex"
                      justifyContent="space-around"
                      backgroundColor="#70d8bd"
                      borderRadius="10px"
                    >
                      <Box
                        display="grid"
                        gridTemplateColumns="repeat(2, 1fr)"
                        gap={2}
                      >
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Tag Name
                          </Form.Label>
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Tag Address
                          </Form.Label>
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Description
                          </Form.Label>
                        </Form.Group>
                      </Box>

                      <Box>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Input Vlaue
                          </Form.Label>

                          <Form.Control
                            style={{ marginLeft: "10px", width: "97%" }}
                            type="RecipeName"
                            name="ProductManufactured"
                            placeholder="RecipeName"
                          />
                        </Form.Group>
                        <Form.Label className="lblHdrclass required">
                          Range :Min-Max
                        </Form.Label>
                      </Box>
                    </Box>
                  </Box>
                </Box>

                <Button
                  color="danger"
                  variant="contained"
                  style={{
                    backgroundColor: "#70d8bd",
                    width: "100px",
                    float: "right",
                    margin: "2px",
                    marginRight: "7%",
                  }}
                  onClick={() => {
                    setCreateOne(true);
                    swal({
                      title: "Complete !",
                      text: " Created Recipe Sucessfully!",
                      icon: "success",
                      timer: 5000, 
                      buttons: false, 
                    });
                  }}
                >
                  Next
                </Button>
                <Button
                  color="secondary"
                  variant="contained"
                  style={{
                    backgroundColor: "red",
                    width: "100px",
                    float: "right",
                    margin: "2px",
                    marginRight: "7%",
                  }}
                  onClick={() => {
                    setCreateOne(false);
                  }}
                >
                  Back
                </Button>
              </Box>
            </Box>
          ) : (
            <Box className="ScrollContainer">
              <Box display="grid" gridTemplateColumns="repeat(4, 1fr)" gap={2}>
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Recipe Name
                  </Form.Label>

                  <Form.Control
                    style={{ marginLeft: "10px", width: "97%" }}
                    type="RecipeName"
                    name="ProductManufactured"
                    placeholder="Azithromycin"
                  />
                </Form.Group>
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Description
                  </Form.Label>

                  <Form.Control
                    style={{ marginLeft: "10px", width: "97%" }}
                    width="90%"
                    type="Description"
                    name="Description"
                    placeholder="Treat bacterial infections"
                  />
                </Form.Group>
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Equipment Name /Id
                  </Form.Label>

                  <Select
                    // options={EquipmentOptions}
                    // onChange={handleEquipmentChange}
                    placeholder="RMG001"
                    styles={colourStyles}
                  />
                </Form.Group>
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Product Name/Code
                  </Form.Label>

                  <Select
                    // options={this.state.SamMethodOptions}
                    // onChange={this.SamplingMethodhandleChange}
                    placeholder="AZMYN"
                    styles={colourStyles}
                    // defaultValue={this.state.SamMethodOptions[0]}
                    //isDisabled
                  />
                </Form.Group>
                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Associated Master Batch Record
                  </Form.Label>

                  <Select
                    // options={SourceOptions}
                    // onChange={handleSourceChange}
                    placeholder="ABRM001"
                    styles={colourStyles}
                  />
                </Form.Group>

                <Form.Group as={Row} controlId="SamplingMethod">
                  <Form.Label className="lblHdrclass required">
                    Change Control No
                  </Form.Label>

                  <Select
                    // options={this.state.SamMethodOptions}
                    // onChange={this.SamplingMethodhandleChange}
                    placeholder="CC-001"
                    styles={colourStyles}
                    // defaultValue={this.state.SamMethodOptions[0]}
                    //isDisabled
                  />
                </Form.Group>
              </Box>
              <Box margin="20px">
                <h4>Group1</h4>
                <Box border="1px dotted" padding={3}>
                  <Box
                    marginTop="20px"
                    display="flex"
                    justifyContent="space-around"
                    backgroundColor="#70d8bd"
                    borderRadius="10px"
                  >
                    <Box
                      display="grid"
                      gridTemplateColumns="repeat(2, 1fr)"
                      gap={2}
                    >
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Tag Name
                        </Form.Label>
                      </Form.Group>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Tag Address
                        </Form.Label>
                      </Form.Group>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Description
                        </Form.Label>
                      </Form.Group>
                    </Box>

                    <Box>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Input Vlaue
                        </Form.Label>

                        <Form.Control
                          style={{ marginLeft: "10px", width: "97%" }}
                          type="RecipeName"
                          name="ProductManufactured"
                          placeholder="RecipeName"
                        />
                      </Form.Group>
                      <Form.Label className="lblHdrclass required">
                        Range :Min-Max
                      </Form.Label>
                    </Box>
                  </Box>{" "}
                  <Box
                    marginTop="20px"
                    display="flex"
                    justifyContent="space-around"
                    backgroundColor="#70d8bd"
                    borderRadius="10px"
                  >
                    <Box
                      display="grid"
                      gridTemplateColumns="repeat(2, 1fr)"
                      gap={2}
                    >
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Tag Name
                        </Form.Label>
                      </Form.Group>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Tag Address
                        </Form.Label>
                      </Form.Group>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Description
                        </Form.Label>
                      </Form.Group>
                    </Box>

                    <Box>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Input Vlaue
                        </Form.Label>

                        <Form.Check
                          type="switch"
                          // style={{marginTop:"-50px" }}
                          id="custom-switch"
                          // checked={isChecked}
                          // onChange={handleChange}
                        />
                      </Form.Group>
                      <Form.Label className="lblHdrclass required">
                        Write value
                      </Form.Label>
                    </Box>
                  </Box>{" "}
                  <Box
                    marginTop="20px"
                    display="flex"
                    justifyContent="space-around"
                    backgroundColor="#70d8bd"
                    borderRadius="10px"
                  >
                    <Box
                      display="grid"
                      gridTemplateColumns="repeat(2, 1fr)"
                      gap={2}
                    >
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Tag Name
                        </Form.Label>
                      </Form.Group>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Tag Address
                        </Form.Label>
                      </Form.Group>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Description
                        </Form.Label>
                      </Form.Group>
                    </Box>

                    <Box>
                      <Form.Group as={Row} controlId="SamplingMethod">
                        <Form.Label className="lblHdrclass required">
                          Input Vlaue
                        </Form.Label>

                        <Form.Control
                          style={{ marginLeft: "10px", width: "97%" }}
                          type="RecipeName"
                          name="ProductManufactured"
                          placeholder="RecipeName"
                        />
                      </Form.Group>
                      <Form.Label className="lblHdrclass required">
                        Range :Min-Max
                      </Form.Label>
                    </Box>
                  </Box>
                </Box>
              </Box>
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
                  setCreateOne(true);
                }}
              >
                Next
              </Button>
            </Box>
          )}
        </>
      ) : (
        <Box>
          <>
            {ReviewStatus ? (
               <Box>
               <Box className="ScrollContainer">
                 <Box
                   display="grid"
                   gridTemplateColumns="repeat(4, 1fr)"
                   gap={2}
                 >
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Recipe Name
                     </Form.Label>
 
                     <Form.Control
                       style={{ marginLeft: "10px", width: "97%" }}
                       type="RecipeName"
                       name="ProductManufactured"
                       placeholder="RecipeName"
                     />
                   </Form.Group>
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Description
                     </Form.Label>
 
                     <Form.Control
                       style={{ marginLeft: "10px", width: "97%" }}
                       width="90%"
                       type="Description"
                       name="Description"
                       placeholder="Description"
                     />
                   </Form.Group>
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Equipment Name /Id
                     </Form.Label>
 
                     <Select
                       // options={EquipmentOptions}
                       // onChange={handleEquipmentChange}
                       placeholder="Select Equipment Name"
                       styles={colourStyles}
                     />
                   </Form.Group>
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Product Name/Code
                     </Form.Label>
 
                     <Select
                       // options={this.state.SamMethodOptions}
                       // onChange={this.SamplingMethodhandleChange}
                       placeholder="Product Name"
                       styles={colourStyles}
                       // defaultValue={this.state.SamMethodOptions[0]}
                       isDisabled
                     />
                   </Form.Group>
                 </Box>
                 <Box margin="20px">
                   <h4>Group1</h4>
                   <Box border="1px dotted" padding={3}>
                     <Box
                       marginTop="20px"
                       display="flex"
                       justifyContent="space-around"
                       backgroundColor="#70d8bd"
                       borderRadius="10px"
                     >
                       <Box
                         display="grid"
                         gridTemplateColumns="repeat(2, 1fr)"
                         gap={2}
                       >
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Tag Name
                           </Form.Label>
                         </Form.Group>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Tag Address
                           </Form.Label>
                         </Form.Group>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Description
                           </Form.Label>
                         </Form.Group>
                       </Box>
 
                       <Box>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Input Vlaue
                           </Form.Label>
 
                           <Form.Control
                             style={{ marginLeft: "10px", width: "97%" }}
                             type="RecipeName"
                             name="ProductManufactured"
                             placeholder="RecipeName"
                           />
                         </Form.Group>
                         <Form.Label className="lblHdrclass required">
                           Range :Min-Max
                         </Form.Label>
                       </Box>
                     </Box>{" "}
                     <Box
                       marginTop="20px"
                       display="flex"
                       justifyContent="space-around"
                       backgroundColor="#70d8bd"
                       borderRadius="10px"
                     >
                       <Box
                         display="grid"
                         gridTemplateColumns="repeat(2, 1fr)"
                         gap={2}
                       >
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Tag Name
                           </Form.Label>
                         </Form.Group>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Tag Address
                           </Form.Label>
                         </Form.Group>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Description
                           </Form.Label>
                         </Form.Group>
                       </Box>
 
                       <Box>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Input Vlaue
                           </Form.Label>
 
                           <Form.Check
                             type="switch"
                             // style={{marginTop:"-50px" }}
                             id="custom-switch"
                             // checked={isChecked}
                             // onChange={handleChange}
                           />
                         </Form.Group>
                         <Form.Label className="lblHdrclass required">
                           Write value
                         </Form.Label>
                       </Box>
                     </Box>{" "}
                     <Box
                       marginTop="20px"
                       display="flex"
                       justifyContent="space-around"
                       backgroundColor="#70d8bd"
                       borderRadius="10px"
                     >
                       <Box
                         display="grid"
                         gridTemplateColumns="repeat(2, 1fr)"
                         gap={2}
                       >
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Tag Name
                           </Form.Label>
                         </Form.Group>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Tag Address
                           </Form.Label>
                         </Form.Group>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Description
                           </Form.Label>
                         </Form.Group>
                       </Box>
 
                       <Box>
                         <Form.Group as={Row} controlId="SamplingMethod">
                           <Form.Label className="lblHdrclass required">
                             Input Vlaue
                           </Form.Label>
 
                           <Form.Control
                             style={{ marginLeft: "10px", width: "97%" }}
                             type="RecipeName"
                             name="ProductManufactured"
                             placeholder="RecipeName"
                           />
                         </Form.Group>
                         <Form.Label className="lblHdrclass required">
                           Range :Min-Max
                         </Form.Label>
                       </Box>
                     </Box>
                   </Box>
                 </Box>
 
                 <Button
                   color="danger"
                   variant="contained"
                   style={{
                     backgroundColor: "#70d8bd",
                     width: "100px",
                     float: "right",
                     margin: "2px",
                     marginRight: "7%",
                   }}
                   onClick={() => {
                     setReviewStatus(false);
                   }}
                 >
                   Review
                 </Button>
                 <Button
                   color="secondary"
                   variant="contained"
                   style={{
                     backgroundColor: "red",
                     width: "100px",
                     float: "right",
                     margin: "2px",
                     marginRight: "7%",
                   }}
                   onClick={() => {
                    setReviewStatus(false);
                  }}
                 >
                   Reject
                 </Button>
               </Box>
             </Box>
            ) : (
              <>
                {ReviewHisyory ? (
                  <>
                  
                  <Box className="ScrollContainer">
                 <Box
                   display="grid"
                   gridTemplateColumns="repeat(4, 1fr)"
                   gap={2}
                 >
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Recipe Name
                     </Form.Label>
 
                     <Form.Control
                       style={{ marginLeft: "10px", width: "97%" }}
                       type="RecipeName"
                       name="ProductManufactured"
                       placeholder="RecipeName"
                     />
                   </Form.Group>
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Description
                     </Form.Label>
 
                     <Form.Control
                       style={{ marginLeft: "10px", width: "97%" }}
                       width="90%"
                       type="Description"
                       name="Description"
                       placeholder="Description"
                     />
                   </Form.Group>
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Equipment Name /Id
                     </Form.Label>
 
                     <Select
                       // options={EquipmentOptions}
                       // onChange={handleEquipmentChange}
                       placeholder="Select Equipment Name"
                       styles={colourStyles}
                     />
                   </Form.Group>
                   <Form.Group as={Row} controlId="SamplingMethod">
                     <Form.Label className="lblHdrclass required">
                       Product Name/Code
                     </Form.Label>
 
                     <Select
                       // options={this.state.SamMethodOptions}
                       // onChange={this.SamplingMethodhandleChange}
                       placeholder="Product Name"
                       styles={colourStyles}
                       // defaultValue={this.state.SamMethodOptions[0]}
                       isDisabled
                     />
                   </Form.Group>
                 </Box>
                 
                 <Box height="50vh" margin="20px">
                      <DataGrid rows="" columns={Reviewcolumns} />
                    </Box>
                
                 <Button
                   color="secondary"
                   variant="contained"
                   style={{
                     backgroundColor: "red",
                     width: "100px",
                     float: "right",
                     margin: "2px",
                     marginRight: "7%",
                   }}
                   onClick={() => {
                    setReviewHisyory(false);
                  }}
                 >
                   Back
                 </Button>
               </Box>
                  </>
                ) : (
                  <Box>
                    <Box
                      display="flex"
                      alignItems="baseline"
                      justifyContent="space-between"
                      gap={10}
                    >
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
                      <Box>
                        <Button style={{ marginRight: "10px" }}>
                          Equipment
                        </Button>
                        <Button style={{ marginRight: "10px" }}>Product</Button>
                        <Button style={{ marginRight: "10px" }}>Status</Button>
                        <Button style={{ marginRight: "10px" }}>More+</Button>
                      </Box>
                      <Box>
                        <Button
                          variant="success"
                          onClick={() => {
                            setCreate(true);
                          }}
                        >
                          Create
                        </Button>
                      </Box>
                    </Box>

                    <Box height="75vh">
                      <DataGrid rows={rows} columns={columns} />
                    </Box>
                  </Box>
                )}
              </>
            )}
          </>
        </Box>
      )}
    </Box>
  );
};

export default RecipeManager;
