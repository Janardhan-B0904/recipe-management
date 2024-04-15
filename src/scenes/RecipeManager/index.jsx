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
  const [Create ,setCreate] =useState(false);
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
                      <IconButton>
                        <AddIcon sx={{ color: blue[500] }} title={"ADD"} />{" "}
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
              </Menu>
            </React.Fragment>
          )}
        </PopupState>
      )
    }
  ];

  const rows = [
    {
      id: 1,
      Status: "Draft",
      RecipeName: "ibuprofen",
      Description: "Tablet",
      ProductName: "PC001",
      EquipmentName: "RMG",
    },
    {
      id: 1,
      Status: "Draft",
      RecipeName: "ibuprofen",
      Description: "Tablet",
      ProductName: "PC001",
      EquipmentName: "RMG",
    },
    {
      id: 1,
      Status: "Draft",
      RecipeName: "ibuprofen",
      Description: "Tablet",
      ProductName: "PC001",
      EquipmentName: "RMG",
    },
  ];

  return (
    <Box margin="20px">
      {
        Create ?(
          <Box>

          </Box>

        ):(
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
              <Button style={{ marginRight: "10px" }}>Equipment</Button>
              <Button style={{ marginRight: "10px" }}>Product</Button>
              <Button style={{ marginRight: "10px" }}>Status</Button>
              <Button style={{ marginRight: "10px" }}>More+</Button>
            </Box>
            <Box>
              <Button variant="success" onClick={()=>{setCreate(true)}}>Create</Button>
            </Box>
          </Box>
  
          <Box height="75vh">
            <DataGrid rows={rows} columns={columns} />
          </Box>
        </Box>
        )
      }
     
    </Box>
  );
};

export default RecipeManager;
