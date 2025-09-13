/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: This React component manages recipes, allowing users to create, edit, review status, view review history, and archive recipes. It includes functionalities like rendering different forms based on user actions, interacting with a server API for data retrieval and updates, and using various UI components such as data grids, tooltips, icons, and pop-up menus for a smooth user experience.
*/


import React, { useState } from "react";
import CreateRecipeForm from "./CreateRecipeForm";
import ReviewStatusForm from "./ReviewStatusForm";
import ReviewHistoryForm from "./ReviewHistoryForm";
import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Button, ButtonToolbar } from "react-bootstrap";
import PopupState, { bindTrigger, bindMenu } from "material-ui-popup-state";
import { makeStyles } from "@mui/styles";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import { blue } from "@mui/material/colors";
import { faEllipsisV } from "@fortawesome/free-solid-svg-icons/faEllipsisV";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ReviewsIcon from "@mui/icons-material/Reviews";
import GavelIcon from "@mui/icons-material/Gavel";
import ArchiveIcon from "@mui/icons-material/Archive";
import BootstrapTooltip from "../../CustomComponents/BootstrapTooltip";
import UseApi from "../../CustomComponents/UseApi";
import EditRecipeForm from "./EditRecipeForm";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import { AddDependency, AddRecipeID } from "../../Features/RecipeSlice";
import swal from "sweetalert";
import axios from "axios";
import { useEffect } from "react";
import { RecipeBaseUrl } from "../../RecipeApi/RecipeAPI";

const useStyles = makeStyles({
  completedIcon: {
    color: "green !important",
  },
});

const RecipeManager1 = ({ handleStepClickone }) => {
  const [selectedRow, setSelectedRow] = useState(null);
  const [step, setStep] = useState("main");
  const [reviewStatus, setReviewStatus] = useState(false);
  const [reviewHistory, setReviewHistory] = useState(false);
  const [archiveRecipe, setArchiveRecipe] = useState(null);
  const [editRecipe, setEditRecipe] = useState(false);
  const [RowData, setRowData] = useState(null);
  const rows = [
    { id: 1, Status: 'Pending', RecipeName: 'Spaghetti Bolognese', Description: 'Classic Italian pasta dish', ProductName: 'Spaghetti/123', EquipmentName: 'Stove/1' },
    { id: 2, Status: 'Approved', RecipeName: 'Chicken Curry', Description: 'Spicy and creamy chicken curry', ProductName: 'Chicken/234', EquipmentName: 'Stove/2' },
    { id: 3, Status: 'Draft', RecipeName: 'Vegetable Stir Fry', Description: 'Quick and healthy stir fry', ProductName: 'Vegetables/345', EquipmentName: 'Wok/3' },
    { id: 4, Status: 'Rejected', RecipeName: 'Beef Stew', Description: 'Hearty beef stew with vegetables', ProductName: 'Beef/456', EquipmentName: 'Pot/4' },
    { id: 5, Status: 'Pending', RecipeName: 'Fish Tacos', Description: 'Tacos with grilled fish', ProductName: 'Fish/567', EquipmentName: 'Grill/5' },
    { id: 6, Status: 'Approved', RecipeName: 'Pancakes', Description: 'Fluffy pancakes with syrup', ProductName: 'Pancake Mix/678', EquipmentName: 'Griddle/6' },
    { id: 7, Status: 'Draft', RecipeName: 'Caesar Salad', Description: 'Salad with Caesar dressing', ProductName: 'Lettuce/789', EquipmentName: 'Bowl/7' },
    { id: 8, Status: 'Rejected', RecipeName: 'Tomato Soup', Description: 'Creamy tomato soup', ProductName: 'Tomatoes/890', EquipmentName: 'Pot/8' },
    { id: 9, Status: 'Pending', RecipeName: 'Grilled Cheese', Description: 'Grilled cheese sandwich', ProductName: 'Cheese/901', EquipmentName: 'Grill/9' },
    { id: 10, Status: 'Approved', RecipeName: 'BBQ Ribs', Description: 'Ribs with BBQ sauce', ProductName: 'Ribs/012', EquipmentName: 'Grill/10' },
  ];
  const [RecipeRowData, setRecipeRowData] = useState(rows);
  const dispatch = useDispatch();

  const handleActions = (selection) => {
    setSelectedRow(selection[0]);
  };

  const handleReviewRecipe = () => {
    setReviewStatus(true);
    setStep("reviewStatus");
  };

  const handleEditRecipe = () => {
    setEditRecipe(true);
    setStep("editRecipe");
  };

  const handleCreateRecipe = () => {
    setStep("createRecipe");
  };

  // const { error: error, data: Recipedata } = UseApi("Recipe/Recipes",step);
  // const RecipeRowData = Recipedata?.ObjectResult;
  const StepDependency = useSelector((state) => state.RMS.Dependency);
  const getRecipes = async () => {
    const url =
      `${RecipeBaseUrl}Recipe/Recipes`;
    const response = await axios.get(url);
    setRecipeRowData(response?.data?.ObjectResult); // update the state with the fetched data
  };
  useEffect(() => {
    getRecipes();
  }, [StepDependency]);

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
      renderCell: (params) => (
        <PopupState variant="popover" popupId="demo-popup-menu">
          {(popupState) => (
            <React.Fragment>
              <ButtonToolbar>
                <BootstrapTooltip title="Menu">
                  <IconButton {...bindTrigger(popupState)}>
                    <FontAwesomeIcon icon={faEllipsisV} variant="contained" />
                  </IconButton>
                </BootstrapTooltip>
              </ButtonToolbar>

              <Menu {...bindMenu(popupState)}>
                {/* disabled the  meniitem  based on the status */}
                <MenuItem onClick={popupState.close} disabled={params.row.Status==="Approved"}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Edit Recipe">
                      <IconButton
                        onClick={() => {
                          handleEditRecipe();
                          dispatch(AddRecipeID(params.row.RecipeId));
                        }}
                      >
                        <EditIcon sx={{ color: blue[500] }} title={"EDIT"} />
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
                {/* disabled the  meniitem  based on the status */}
                <MenuItem onClick={popupState.close} disabled={params.row.Status==="Approved"}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Review status">
                      <IconButton
                        onClick={() => {
                          handleReviewRecipe();
                          dispatch(AddRecipeID(params.row.RecipeId));
                        }}
                      >
                        <ReviewsIcon sx={{ color: blue[500] }} title={"ADD"} />
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
                {/* disabled the  meniitem  based on the status */}
                <MenuItem onClick={popupState.close} disabled={params.row.Status==="Approved"}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Review History">
                      <IconButton
                        onClick={() => {
                          setReviewHistory(true);
                          handleActions(params.row.RecipeId);
                          setStep("reviewHistory");
                          dispatch(AddRecipeID(params.row.RecipeId));
                        }}
                      >
                        <GavelIcon sx={{ color: blue[500] }} title={"ADD"} />
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
                <MenuItem onClick={popupState.close}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Archive Recipe">
                      <IconButton
                        onClick={() => {
                          setArchiveRecipe({ RecipeId: params.row.RecipeId });
                          ConfromArchive();
                          setRowData(params.row);
                          dispatch(AddRecipeID(params.row.RecipeId));
                          dispatch(AddRecipeID(params.row.RecipeId));
                        }}
                      >
                        <ArchiveIcon
                          sx={{ color: blue[500] }}
                          title={"ARCHIVE"}
                        />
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

 
  const RecipeId = useSelector((state) => state.RMS.RecipeID);

  const ConfromArchive = () => {
    Swal.fire({
      title: "Do you want to Archive the Recipe?",
      showDenyButton: true,
      confirmButtonText: "yes",
      denyButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        const endpoint = `${RecipeBaseUrl}Recipe/Archive?recipeId=${RecipeId}&userId=0`;

        axios
          .put(endpoint)
          .then((response) => {
            swal({
              title: "Complete!",
              text: "Recipe Archived Successfully!",
              icon: "success",
              timer: 2000,
              buttons: false,
            });
            setTimeout(() => {
              setStep("main");
              dispatch(AddDependency(RecipeId))
            }, 2000);
          })
          .catch((error) => {
            console.error(error); // Log the error if needed
            // Handle error actions here
            swal({
              title: "Error!",
              text: "Failed to Archive the Recipe!",
              icon: "error",
              timer: 5000,
              buttons: false,
            });
            setStep("main");
          });
      }
    });
  };

  const renderStep = () => {
    switch (step) {
      case "createRecipe":
        return <CreateRecipeForm setStep={setStep} />;
      case "editRecipe":
        return <EditRecipeForm setStep={setStep} />;
      case "reviewStatus":
        return <ReviewStatusForm selectedRow={selectedRow} setStep={setStep} />;
      case "reviewHistory":
        return <ReviewHistoryForm setStep={setStep} recipeId={selectedRow} />;
      default:
        return (
          <Box>
            <Box
              display="flex"
              flexDirection="row-reverse"
              alignItems="baseline"
              justifyContent="space-between"
              gap={10}
              style={{ paddingBottom: "10px" }}
            >
              <Box>
                <Button
                  variant="success"
                  onClick={() => {
                    handleCreateRecipe();
                  }}
                >
                  Create
                </Button>
              </Box>
            </Box>

            <Box height="75vh">
              <DataGrid
                rows={RecipeRowData || []}
                columns={columns}
                slots={{ toolbar: GridToolbar }}
                onRowSelectionModelChange={handleActions}
                getRowId={(row) => row.id}
                //  getRowId={(row) => row.id}
              />
            </Box>
          </Box>
        );
    }
  };

  return <Box margin="20px">{renderStep()}</Box>;
};

export default RecipeManager1;
