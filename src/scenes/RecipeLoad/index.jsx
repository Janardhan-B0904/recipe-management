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
import Select from "react-select";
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
const RecipeLoad = ({ handleStepClickone }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [Create, setCreate] = useState(false);
  const classes = useStyles();

  const handleChange = () => {
    setIsChecked(!isChecked);
  };

  const columns = [
    { field: "ParameterName", headerName: "Parameter Name" },
    { field: "ParameterValue", headerName: "Parameter Value", flex: 1, cellClassName: "name-column--cell" },
    { field: "UnitOfMeasure", headerName: "Unit of Measure", flex: 1 },
    { field: "LiveValue", headerName: "Live value", flex: 1 },
    { field: "WriteStatus", headerName: "Write Status", flex: 1 },
  ];
  
  const rows = [
    {
      id: 1,
      ParameterName: "DRY CYCLE1 IMPELLER SLOW SET",
      ParameterValue: "1200",
      UnitOfMeasure: "Sec",
      LiveValue: "1200",
      WriteStatus: "Complete",
    },
    {
      id: 2,
      ParameterName: "DRY CYCLE1 IMPELLER FAST SET",
      ParameterValue: "0",
      UnitOfMeasure: "Sec",
      LiveValue: "0",
      WriteStatus: "Complete",
    },
    {
      id: 3,
      ParameterName: "DRY CYCLE1 CHOPPER DELAY",
      ParameterValue: "0",
      UnitOfMeasure: "Sec",
      LiveValue: "-",
      WriteStatus: "Writing",
    },
    {
      id: 4,
      ParameterName: "DRY CYCLE1 CHOPPER SLOW SET",
      ParameterValue: "180",
      UnitOfMeasure: "Sec",
      LiveValue: "-",
      WriteStatus: "Writing",
    },
    {
      id: 5,
      ParameterName: "DRY CYCLE1 CHOPPER FAST SET",
      ParameterValue: "20",
      UnitOfMeasure: "Sec",
      LiveValue: "-",
      WriteStatus: "Writing",
    },
  ];
  

  return (
    <Box margin="20px">
      <Box>
        <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
        <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Equipment Name /Id
            </Form.Label>

            <Select
              // options={EquipmentOptions}
              // onChange={handleEquipmentChange}
              placeholder="BLENDER001"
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
              placeholder="IBUPROFEN"
              styles={colourStyles}
              // defaultValue={this.state.SamMethodOptions[0]}
              //isDisabled
            />
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Batch No
            </Form.Label>

            <Form.Control
              style={{marginLeft:'10px',width:"97%"}}
              type="RecipeName"
              name="Batch No"
              placeholder="BN005"
            />
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Lot No
            </Form.Label>

            <Form.Control
              style={{marginLeft:'10px',width:"97%"}}
              type="Description"
              name="Lot No"
              placeholder="LN002"
            />
          </Form.Group>
          
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Recipe Name/Code
            </Form.Label>

            <Select
              // options={SourceOptions}
              // onChange={handleSourceChange}
              placeholder="IBUPROFEN-RN001"
              styles={colourStyles}
            />
          </Form.Group>

          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
            </Form.Label>
            <p style={{marginTop:"25px"}}>Communication Status:<span style={{color:"green",paddingLeft:5}}>Success</span></p>
          </Form.Group>
        </Box>
        <Button variant="success" style={{
            float:"right",
            marginTop:'-53px'
        }}>Test</Button>
        <Box  className="ScrollContainer2">
          <h5 style={{ color: "#70d8bd" }}>Group 1</h5>
          <div style={{ height: 300, width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              pageSize={5}
              checkboxSelection
            />
          </div>
          <h5 style={{ color: "#70d8bd" }}>Group 2</h5>
          <div style={{ height: 300, width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              pageSize={5}
              checkboxSelection
            />
            
          </div>
        
         
        </Box>
        <Button 
        variant="success"
        onClick={() => {
          swal({
            title: "Complete!",
            text: "Recipe Loaded Sucessfully!",
            icon: "success",
            timer: 5000, 
            buttons: false, 
          });
        }}
        style={{
            float:'right'
        }}>Load</Button>
      </Box>
    </Box>
  );
};

export default RecipeLoad;
