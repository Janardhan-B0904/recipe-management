import { Box, FormControl, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import React, { useEffect, useState } from "react";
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
import { useFormik } from "formik";
import { RecipeTestValidationSchema } from "../RecipeTest/RecipeTestValidationSchema";
import { useDispatch, useSelector } from "react-redux";
import UseApi from "../../CustomComponents/UseApi";
import GeneralDataGrid from "../../CustomComponents/GeneralDataGrid";
import useApiPost from "../../CustomComponents/UseApiPost";
import { ResetRecipeLoad } from "../../Features/RecipeSlice";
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
  const [communicationStatus, setCommunicationStatus] = useState("");
  const [isRecipeVisible, setIsRecipeVisible] = useState(false);
  const [productData, setProductData] = useState(null);
  const [recipeData, setRecipeData] = useState(null);
  const [connectionTest, setConnectionTest] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [recipeByIdData, setRecipeByIdData] = useState(null);
  const classes = useStyles();

  const initialValues = {
    Product: [],
    Equipment: [],
    BatchNumber: "",
    LotNumber: "",
    Recipe: [],
  };
  const { values, handleBlur, handleChange, handleSubmit, errors, touched, setFieldTouched } = useFormik({
    initialValues: initialValues,
    validationSchema: RecipeTestValidationSchema,
    onSubmit: (values) => {
      //console.log(values);
    },
  });
  const dispatch = useDispatch();
  useEffect(() => {
    // Reset the state on component mount
    dispatch(ResetRecipeLoad());

    // Cleanup function to reset state on unmount
    return () => {
      dispatch(ResetRecipeLoad());
    };
  }, [dispatch]);
  //Api calls
  // Equipment
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments?sourceId=1",{},true);
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Product
  const equipmentId = useSelector(
    (state) => state.RMS.RecipeLoad.equipment.value
  );
  const { error: ProductError, data: ProductData } = UseApi(`Products?equipmentId=${equipmentId}`, {
    equipmentId,
  }, !!equipmentId);
  useEffect(() => {
    // Fetch products only if equipmentId is available
    console.log("Equipment ID updated:", equipmentId);
    if (equipmentId) {
      if (ProductData) {
        setProductData(ProductData);
      }
      //setIsProductOptionsLoading(false);
    } else {
      // Reset product data if equipmentId is not available
      setProductData(null);
    }
  }, [equipmentId,ProductData]);

  const ProductOptions = productData?.ObjectResult.map((item) => ({
    value: item.ProductId,
    label: item.ProductName,
  }));
  // Recipe
  const productId = useSelector((state) => state.RMS.RecipeLoad.product.value);
  const { error: RecipeError, data: RecipeData } = UseApi(`Recipe/Recipes?equipmentId=${equipmentId}&productId=${productId}`, {
    equipmentId,
    productId,
  },!!(equipmentId && productId));
  useEffect(() => {
    if (equipmentId && productId) {
      if (RecipeData) {
        setRecipeData(RecipeData);
      }
    } else {
      setRecipeData(null);
    }
  }, [productId, RecipeData]);
  const RecipeOptions = recipeData?.ObjectResult.map((item) => ({
    value: item.RecipeId,
    label: item.RecipeName,
  }));

  //handleChanges
  const handleEquipmentChange = (selectedOption) => {
    values.Equipment = selectedOption;
    setFieldTouched("Equipment", true);
    dispatch({
      type: "RMS/UpdateEquipment",
      payload: selectedOption,
      target: "RecipeLoad",
    });
  };
  const handleProductChange = (selectedOption) => {
    values.Product = selectedOption;
    setFieldTouched("Product", true);
    dispatch({
      type: "RMS/UpdateProduct",
      payload: selectedOption,
      target: "RecipeLoad",
    });
  };
  const handleRecipeChange = (selectedOption) => {
    values.Recipe = selectedOption;
    setFieldTouched("Recipe", true);
    dispatch({
      type: "RMS/UpdateRecipe",
      payload: selectedOption,
      target: "RecipeLoad",
    });
    // if (selectedOption != null) {
    //   setIsRecipeVisible(true);
    // }
  };
  const handleBlurForSelect = (field) => () => {
    setFieldTouched(field, true);
  };

  //onClicks
  //TestConnection
  const { error: TestConnError, data: TestConnData } = UseApi(
    "LoadRecipe/TestConnection",{},!!connectionTest
  );
  const testConnection = () => {
    handleSubmit();
    console.log("Test conn clicked");
    setConnectionTest(true);
    if (TestConnData?.StatusCode == 1) {
      setCommunicationStatus("Pass");
      setIsConnected(true);
      swal({
        title: "Complete !",
        text: "Connection Sucessfull!",
        icon: "success",
        timer: 3000,
        buttons: false,
      });
    } else {
      setCommunicationStatus("Fail");
      setIsConnected(false);
      setConnectionTest(false);
    }
  }

  const displayStatus = () => {
    if (communicationStatus == "Pass") {
      return <span style={{ color: 'green', marginLeft: '10px' }}>Pass</span>
    } else if (communicationStatus == "Fail") {
      return <span style={{ color: 'red', marginLeft: '10px' }}>Fail</span>
    } else {
      return <span>To be tested</span>
    }

  }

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

  const apiResponse = {
    "Group 1": [
      { id: 1, parameter: "Parameter 1", value: 100, unit: "kg", liveValue: 95, status: "OK" },
      { id: 2, parameter: "Parameter 2", value: 200, unit: "m", liveValue: 195, status: "Warning" },
    ],
    "Group 2": [
      { id: 3, parameter: "Parameter 3", value: 50, unit: "L", liveValue: 48, status: "OK" },
      { id: 4, parameter: "Parameter 4", value: 150, unit: "g", liveValue: 155, status: "Error" },
    ],
  };

  const recipeId = useSelector((state) => state.RMS.RecipeLoad.recipe.value);
  const { error: RecipeByIdError, data: RecipeByIdData } = UseApi(`Recipe/${recipeId}`, {
    //recipeId: recipeId,
  },!!(recipeId));
  useEffect(()=>{
    if (recipeId) {
      if (RecipeByIdData) {
        setRecipeByIdData(RecipeByIdData);
        setIsRecipeVisible(true);
      }
    } else {
      setRecipeByIdData(null);
    }
  },[recipeId,RecipeByIdData])
  const { testError, testData } = useApiPost(`/RecipeTest/Test?recipeId=${recipeId}`, {
    RecipeID: recipeId,
  });
  const sendLoadRequest = () => {
    if (testData.ObjectResult.StatusCode == 1) {
      swal({
        title: "Testing!",
        text: "Sent Test Request Sucessfully!",
        icon: "success",
        timer: 2000,
        buttons: false,
      });
    }
  };


  return (
    <Box margin="20px">
      <Box>
        <Box display="grid" gridTemplateColumns="repeat(3, 1fr)" gap={2}>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">Equipment</Form.Label>

            <Select
              options={EquipmentOptions}
              onChange={handleEquipmentChange}
              placeholder="Select Equipment"
              styles={colourStyles}
              onBlur={handleBlurForSelect("Equipment")}
            />
            {touched.Equipment && errors.Equipment && (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Equipment}
              </div>
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Product Name/Code
            </Form.Label>

            <Select
              options={ProductOptions}
              onChange={handleProductChange}
              placeholder="Select Product"
              styles={colourStyles}
              onBlur={handleBlurForSelect("Product")}
            />
            {touched.Product && errors.Product && (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Product}
              </div>
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Batch Number
            </Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              type="RecipeName"
              name="BatchNumber"
              placeholder="Enter Batch Number"
              autoComplete="off"
              styles={colourStyles}
              value={values.BatchNumber}
              onChange={handleChange}
              onBlur={handleBlurForSelect("BatchNumber")}
            />
            {touched.BatchNumber && errors.BatchNumber && (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.BatchNumber}
              </div>
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Lot Number
            </Form.Label>
            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              type="RecipeName"
              name="LotNumber"
              placeholder="Enter Lot Number"
              autoComplete="off"
              styles={colourStyles}
              value={values.LotNumber}
              onChange={handleChange}
              onBlur={handleBlurForSelect("LotNumber")}
            />
            {touched.LotNumber && errors.LotNumber && (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.LotNumber}
              </div>
            )}
          </Form.Group>
          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required">
              Recipe Name/Code
            </Form.Label>

            <Select
              options={RecipeOptions}
              onChange={handleRecipeChange}
              placeholder="Select Recipe"
              styles={colourStyles}
              onBlur={handleBlurForSelect("Recipe")}
            />
            {touched.Recipe && errors.Recipe && (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Recipe}
              </div>
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required"></Form.Label>
            <p style={{ marginTop: "25px" }}>Communication Status: {displayStatus()}</p>
          </Form.Group>
        </Box>
        <Button
          variant="success"
          onClick={testConnection}
          style={{
            float: "right",
            marginTop: "-53px",
            position: "relative"
          }}
        >
          Test
        </Button>
        {recipeByIdData && (
          <Box>
            <GeneralDataGrid apiResponse={recipeByIdData} />
            <Button
              variant="success"
              disabled={communicationStatus != "Pass"}
              onClick={() => {
                swal({
                  title: "Complete !",
                  text: "Loaded Recipe Sucessfully!",
                  icon: "success",
                  timer: 5000,
                  buttons: false,
                });
              }}
              style={{
                float: 'right',
                margin:"10px"
              }}>Load</Button></Box>)}

      </Box>
    </Box>
  );
};

export default RecipeLoad;
