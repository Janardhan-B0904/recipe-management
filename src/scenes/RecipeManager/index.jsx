import { Box, FormControl, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import React, { useEffect, useState } from "react";
import { Form, Row, Col, Button, ButtonToolbar } from "react-bootstrap";
import PopupState, { bindTrigger, bindMenu } from "material-ui-popup-state";
import AddIcon from "@mui/icons-material/Add";
import { makeStyles, styled } from "@mui/styles";
import IconButton from "@mui/material/IconButton";
import EditIcon from '@mui/icons-material/Edit';
import { blue, grey } from "@mui/material/colors";
import { faEllipsisV } from "@fortawesome/free-solid-svg-icons/faEllipsisV";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ReviewsIcon from "@mui/icons-material/Reviews";
import Select from "react-select";
import { Description, Reviews } from "@mui/icons-material";
import GavelIcon from "@mui/icons-material/Gavel";
import ArchiveIcon from "@mui/icons-material/Archive";
import swal from "sweetalert";
import { useFormik } from "formik";
import { RecipeManagerValidationSchema } from "./RecipeManagerValidationSchema";
import { useDispatch } from "react-redux";
import UseApi from "../../CustomComponents/UseApi";
import GeneralParamValueInput from "../../CustomComponents/GeneralParamValueInput";
import useApiPut from "../../CustomComponents/UseApiPut";
import axios from "axios";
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
  const [editRecipe, setEditRecipe] = useState(false);
  const [CreateOne, setCreateOne] = useState(false);
  const [ReviewStatus, setReviewStatus] = useState(false);
  const [ReviewHisyory, setReviewHisyory] = useState(false);
  const [ReviewData, setReviewData] = useState(null);
  const [approveStatus, setApproveStatus] = useState(null);
  const [rejectStatus, setRejectStatus] = useState(null);
  const [archiveRecipe, setArchiveRecipe] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [reviewHistoryData, setReviewHistoryData] = useState([]);
  const classes = useStyles();

  const initialValues = {
    Product: [],
    Equipment: [],
    RecipeName: "",
    Description: "",
    AMBR: [],
    CCNumber: "",
  };
  const { values, handleBlur, handleChange, handleSubmit, errors } = useFormik({
    initialValues: initialValues,
    validationSchema: RecipeManagerValidationSchema,
    onSubmit: (values) => {
      //console.log(values);
    },
  });
  const dispatch = useDispatch();

  //Api calls
  // Equipment
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments");
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Product
  const { error: ProductError, data: ProductData } = UseApi("Products");
  const ProductOptions = ProductData?.ObjectResult.map((item) => ({
    value: item.ProductId,
    label: item.ProductName,
  }));
  // AMBR
  const { error: AMBRError, data: AMBRData } = UseApi("AMBR");
  const AMBROptions = AMBRData?.ObjectResult.map((item) => ({
    value: item.AMBRId,
    label: item.AMBRName,
  }));
  const { approveError, approveData } = useApiPut("Approve", approveStatus);
  const { rejectError, rejectData } = useApiPut("Reject", rejectStatus);
  const { archiveRecipeError, archiveRecipeData } = useApiPut(
    "ArchiveRecipe",
    archiveRecipe
  );

  //handleChanges
  const handleEquipmentChange = (selectedOption) => {
    values.Equipment = selectedOption;
    dispatch({
      type: "RMS/UpdateEquipment",
      payload: selectedOption,
      target: "RecipeManager",
    });
    handleSubmit();
  };
  const handleProductChange = (selectedOption) => {
    values.Product = selectedOption;
    dispatch({
      type: "RMS/UpdateProduct",
      payload: selectedOption,
      target: "RecipeManager",
    });
    handleSubmit();
  };
  const handleAMBRChange = (selectedOption) => {
    values.AssociatedMasterBatchRecord = selectedOption;
    dispatch({
      type: "RMS/UpdateAMBR",
      payload: selectedOption,
      target: "RecipeManager",
    });
    handleSubmit();
  };
  const handleActions = (selection) => {
    setSelectedRow(selection[0]);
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
      field: "ActionMenu",
      headerName: "Actions",
      flex: 1,
      renderCell: (params) => (
        <PopupState variant="popover" popupId="demo-popup-menu">
          {(popupState) => (
            <React.Fragment>
              <ButtonToolbar>
                <BootstrapTooltip title="Menu">
                  <IconButton {...bindTrigger(popupState)}>
                    <FontAwesomeIcon icon={faEllipsisV} />
                  </IconButton>
                </BootstrapTooltip>
              </ButtonToolbar>
              <Menu {...bindMenu(popupState)}>
                <MenuItem onClick={popupState.close}>
                  <ButtonToolbar>

                    <BootstrapTooltip title="Edit Recipe">
                      <IconButton onClick={() => { setEditRecipe(true) }}>
                        <EditIcon sx={{ color: blue[500] }} title={"EDIT"} />{" "}

                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
                <MenuItem onClick={popupState.close}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Review status">
                      <IconButton onClick={() => setReviewStatus(true)}>
                        <ReviewsIcon sx={{ color: blue[500] }} title="ADD" />
                      </IconButton>
                    </BootstrapTooltip>
                  </ButtonToolbar>
                </MenuItem>
                {params.row.Status == "Approved" && (
                  <MenuItem onClick={popupState.close}>
                    <ButtonToolbar>
                      <BootstrapTooltip title="Review History">
                        <IconButton
                          onClick={() => {
                            setReviewHisyory(true);
                            setReviewData(params.row);
                            console.log(params.row, "ReviewData");
                          }}
                        >
                          <GavelIcon sx={{ color: blue[500] }} title="ADD" />
                        </IconButton>
                      </BootstrapTooltip>
                    </ButtonToolbar>
                  </MenuItem>
                )}

                <MenuItem onClick={popupState.close}>
                  <ButtonToolbar>
                    <BootstrapTooltip title="Archive Recipe">
                      <IconButton
                        onClick={() =>
                          setArchiveRecipe({ RecipeId: params.row.User })
                        }
                      >
                        <ArchiveIcon
                          sx={{ color: blue[500] }}
                          title="ARCHIVE"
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
  const apiData = {
    TagName: "Speed",
    TagAddress: "T001",
    type: "dropdown",
    name: "BlenderSpeed",
    options: ["Option1", "Option2"],
    ParamValue: "Option1",
    values: {
      Description: "Measure speed",
      UnitofMeasure: "RPM",
      Minimumvalue: "0",

      Maximumvalue: "20"
    }
  }
  const apiResponse = {
    "Group 1": [
      apiData,
      apiData,
    ],
    "Group 2": [
      apiData,
      apiData,
    ],
  }
  
  const reviewApiData = {
    RecipeName: "Recipe 1",
    Description: "Some description",
    Equipment: "RMG",
    Product: "Iphenac",
    Parameters: [
      {
        TagName: "Speed",
        TagAddress: "T001",
        Description: "Some info",
        InputValue: "20",
        Minimum: "0",
        Maximum: "30",
      },
      {
        TagName: "Current",
        TagAddress: "T002",
        Description: "Some info",
        InputValue: "20",
        Minimum: "0",
        Maximum: "30",
      },
    ],
  };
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
    },
  ];

  useEffect(() => {
    axios
      .get(
        "https://ywqqcim8yf.execute-api.us-east-1.amazonaws.com/dev/api/Recipes/History"
      )
      .then((response) => {
        setReviewHistoryData(response.data);
        console.log(response.data, "ReviewHistoryData");
      })
      .catch((error) => {
        console.error(
          "There was an error fetching the review history data!",
          error
        );
      });
  }, []); // Remove the incorrect dependency array

  const getRowId = (row) => row.User;

  const reviewColumns = [
    { field: "User", headerName: "S.No.", flex: 1 },
    { field: "UserFullName", headerName: "User & Role", flex: 1 },
    { field: "Action", headerName: "Activity", flex: 1 },
    { field: "Timestamp", headerName: "Date and Time", flex: 1 },
    { field: "Remarks", headerName: "Remarks", flex: 1 },
  ];

  // const apiResponse = {
  //   "Group 1": [apiData, apiData],
  //   "Group 2": [apiData, apiData],
  // };
  console.log(ReviewData, "ReviewDataasassa");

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
                  <Form.Group as={Row} controlId="RecipeName">
                    <Form.Label className="lblHdrclass required">
                      Recipe Name
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px", width: "97%" }}
                      type="RecipeName"
                      name="RecipeName"
                      placeholder="Enter Recipe Name"
                      value={values.RecipeName}
                      onChange={handleChange}
                    />
                    {errors.RecipeName ? (
                      <div
                        style={{
                          color: "red",
                          paddingBottom: 10,
                          fontWeight: "500",
                        }}
                      >
                        {errors.RecipeName}
                      </div>
                    ) : (
                      ""
                    )}
                  </Form.Group>
                  <Form.Group as={Row} controlId="Description">
                    <Form.Label className="lblHdrclass required">
                      Description
                    </Form.Label>

                    <Form.Control
                      style={{ marginLeft: "10px", width: "97%" }}
                      width="90%"
                      type="Description"
                      name="Description"
                      placeholder="Enter Description"
                      value={values.Description}
                      onChange={handleChange}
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
                  <Form.Group as={Row} controlId="Equipment">
                    <Form.Label className="lblHdrclass required">
                      Equipment
                    </Form.Label>

                    <Select
                      options={EquipmentOptions}
                      value={values.Equipment}
                      onChange={handleEquipmentChange}
                      placeholder="Select Equipment"
                      styles={colourStyles}
                    />
                    {errors.Equipment ? (
                      <div
                        style={{
                          color: "red",
                          paddingBottom: 10,
                          fontWeight: "500",
                        }}
                      >
                        {errors.Equipment}
                      </div>
                    ) : (
                      ""
                    )}
                  </Form.Group>
                  <Form.Group as={Row} controlId="Product">
                    <Form.Label className="lblHdrclass required">
                      Product Name/Code
                    </Form.Label>

                    <Select
                      options={ProductOptions}
                      value={values.Product}
                      onChange={handleProductChange}
                      placeholder="Select Product"
                      styles={colourStyles}
                    />
                    {errors.Product ? (
                      <div
                        style={{
                          color: "red",
                          paddingBottom: 10,
                          fontWeight: "500",
                        }}
                      >
                        {errors.Product}
                      </div>
                    ) : (
                      ""
                    )}
                  </Form.Group>
                </Box>
                <GeneralParamValueInput apiResponse={apiResponse} />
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
                <Form.Group as={Row} controlId="RecipeName">
                  <Form.Label className="lblHdrclass required">
                    Recipe Name
                  </Form.Label>

                  <Form.Control
                    style={{ marginLeft: "10px", width: "97%" }}
                    type="RecipeName"
                    name="RecipeName"
                    placeholder="Enter Recipe Name"
                    value={values.RecipeName}
                    onChange={handleChange}
                  />
                  {errors.RecipeName ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.RecipeName}
                    </div>
                  ) : (
                    ""
                  )}
                </Form.Group>
                <Form.Group as={Row} controlId="Description">
                  <Form.Label className="lblHdrclass required">
                    Description
                  </Form.Label>

                  <Form.Control
                    style={{ marginLeft: "10px", width: "97%" }}
                    width="90%"
                    type="Description"
                    name="Description"
                    placeholder="Enter Description"
                    value={values.Description}
                    onChange={handleChange}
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
                <Form.Group as={Row} controlId="Equipment">
                  <Form.Label className="lblHdrclass required">
                    Equipment
                  </Form.Label>

                  <Select
                    options={EquipmentOptions}
                    value={values.Equipment}
                    onChange={handleEquipmentChange}
                    placeholder="Select Equipment"
                    styles={colourStyles}
                  />
                  {errors.Equipment ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Equipment}
                    </div>
                  ) : (
                    ""
                  )}
                </Form.Group>
                <Form.Group as={Row} controlId="Product">
                  <Form.Label className="lblHdrclass required">
                    Product Name/Code
                  </Form.Label>

                  <Select
                    options={ProductOptions}
                    value={values.Product}
                    onChange={handleProductChange}
                    placeholder="Select Product"
                    styles={colourStyles}
                  />
                  {errors.Product ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.Product}
                    </div>
                  ) : (
                    ""
                  )}
                </Form.Group>
                <Form.Group as={Row} controlId="AMBR">
                  <Form.Label className="lblHdrclass required">
                    Associated Master Batch Record
                  </Form.Label>

                  <Select
                    options={AMBROptions}
                    value={values.AMBR}
                    onChange={handleAMBRChange}
                    placeholder="Select AMBR"
                    styles={colourStyles}
                  />
                  {errors.AMBR ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.AMBR}
                    </div>
                  ) : (
                    ""
                  )}
                </Form.Group>

                <Form.Group as={Row} controlId="CCNumber">
                  <Form.Label className="lblHdrclass required">
                    Change Control No
                  </Form.Label>

                  <Form.Control
                    style={{ marginLeft: "10px", width: "97%" }}
                    name="CCNumber"
                    placeholder="Enter Change Control Number"
                    autoComplete="off"
                    styles={colourStyles}
                    value={values.CCNumber}
                    onChange={handleChange}
                  />
                  {errors.CCNumber ? (
                    <div
                      style={{
                        color: "red",
                        paddingBottom: 10,
                        fontWeight: "500",
                      }}
                    >
                      {errors.CCNumber}
                    </div>
                  ) : (
                    ""
                  )}
                </Form.Group>
              </Box>
              <Box margin="20px">
                <GeneralParamValueInput apiResponse={apiResponse} />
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
                        value={reviewApiData?.RecipeName}
                        readOnly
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
                        value={reviewApiData?.Description}
                        readOnly
                      />
                    </Form.Group>
                    <Form.Group as={Row} controlId="SamplingMethod">
                      <Form.Label className="lblHdrclass required">
                        Equipment Name /Id
                      </Form.Label>

                      <Select
                        // options={EquipmentOptions}
                        // onChange={handleEquipmentChange}
                        value={{
                          label: reviewApiData?.Equipment,
                          value: reviewApiData?.Equipment,
                        }}
                        placeholder="Select Equipment Name"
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
                        placeholder="Product Name"
                        styles={colourStyles}
                        value={{
                          label: reviewApiData?.Product,
                          value: reviewApiData?.Product,
                        }}
                        // defaultValue={this.state.SamMethodOptions[0]}
                        isDisabled
                      />
                    </Form.Group>
                  </Box>
                  <GeneralParamValueInput
                    apiResponse={apiResponse}
                    isReadOnly={true}
                  />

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
                      setReviewStatus(true);
                      setApproveStatus({ RecipeId: selectedRow });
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
                      setRejectStatus({ RecipeId: selectedRow });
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
                            value={ReviewData?.RecipeName}
                            readOnly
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
                            value={ReviewData?.Description}
                            readOnly
                          />
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Equipment Name /Id
                          </Form.Label>

                          <Form.Control
                            style={{ marginLeft: "10px", width: "97%" }}
                            width="90%"
                            type="Description"
                            name="Description"
                            placeholder="Description"
                            value={ReviewData?.EquipmentName}
                            readOnly
                          />
                        </Form.Group>
                        <Form.Group as={Row} controlId="SamplingMethod">
                          <Form.Label className="lblHdrclass required">
                            Product Name/Code
                          </Form.Label>

                          <Form.Control
                            style={{ marginLeft: "10px", width: "97%" }}
                            width="90%"
                            type="Description"
                            name="Description"
                            placeholder="Description"
                            value={ReviewData?.ProductName}
                            readOnly
                          />
                        </Form.Group>
                      </Box>

                      <Box height="50vh" margin="20px">
                        <DataGrid
                          rows={reviewHistoryData}
                          columns={reviewColumns}
                          getRowId={getRowId}
                          pageSize={5}
                        />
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
                            setCreate(true);
                          }}
                        >
                          Create
                        </Button>
                      </Box>
                    </Box>

                    <Box height="75vh">
                      <DataGrid
                        rows={rows}
                        columns={columns}
                        slots={{ toolbar: GridToolbar }}
                        onRowSelectionModelChange={handleActions}
                      />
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
