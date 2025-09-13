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
import {
  faEllipsisV,
  width,
} from "@fortawesome/free-solid-svg-icons/faEllipsisV";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Select from "react-select";
import swal from "sweetalert";
import { useFormik } from "formik";
import { RecipeTestValidationSchema } from "./RecipeTestValidationSchema";
import UseApi from "../../CustomComponents/UseApi";
import { useDispatch, useSelector } from "react-redux";
import {
  ResetRecipeTest,
  UpdateEquipment,
  UpdateProduct,
} from "../../Features/RecipeSlice";
import GeneralDataGrid from "../../CustomComponents/GeneralDataGrid";
import useApiPost from "../../CustomComponents/UseApiPost";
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
      width: "auto",
    };
  },
};
const RecipeTest = ({ handleStepClickone }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [Create, setCreate] = useState(false);
  const [communicationStatus, setCommunicationStatus] = useState("");
  const [isRecipeVisible, setIsRecipeVisible] = useState(false);
  const [productData, setProductData] = useState(null);
  const [recipeData, setRecipeData] = useState(null);
  const [isProductOptionsLoading, setIsProductOptionsLoading] = useState(false);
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
  const {
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    errors,
    touched,
    setFieldTouched,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: RecipeTestValidationSchema,
    onSubmit: (values) => {
      //console.log(values);
    },
  });
  const dispatch = useDispatch();
  useEffect(() => {
    // Reset the state on component mount
    dispatch(ResetRecipeTest());

    // Cleanup function to reset state on unmount
    return () => {
      dispatch(ResetRecipeTest());
    };
  }, [dispatch]);
  //Api calls
  // Equipment
  const { error: EquipmentError, data: EquipmentData } = UseApi(`Equipments?sourceId=1`,{},true);
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Product
  const equipmentId = useSelector(
    (state) => state.RMS.RecipeTest.equipment.value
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
  const productId = useSelector((state) => state.RMS.RecipeTest.product.value);
  const { error: RecipeError, data: RecipeData } = UseApi(`Recipe/Recipes?equipmentId=${equipmentId}&productId=${productId}`, {
    equipmentId: equipmentId,
    productId: productId,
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
    //setIsProductOptionsLoading(true);
    dispatch({
      type: "RMS/UpdateEquipment",
      payload: selectedOption,
      target: "RecipeTest",
    });
  };
  const handleProductChange = (selectedOption) => {
    values.Product = selectedOption;
    dispatch({
      type: "RMS/UpdateProduct",
      payload: selectedOption,
      target: "RecipeTest",
    });
  };
  const handleRecipeChange = (selectedOption) => {
    values.Recipe = selectedOption;
    dispatch({
      type: "RMS/UpdateRecipe",
      payload: selectedOption,
      target: "RecipeTest",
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
    // const { error: TestConnError, data: TestConnData } = UseApi(
    //   "TestRecipe/Connection"
    // );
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
    }
  };

  const displayStatus = () => {
    if (communicationStatus == "Pass") {
      return <span style={{ color: "green", marginLeft: "10px" }}>Pass</span>;
    } else if (communicationStatus == "Fail") {
      return <span style={{ color: "red", marginLeft: "10px" }}>Fail</span>;
    } else {
      return <span>To be tested</span>;
    }
  };

  const columns = [
    { field: "ParameterName", headerName: "Parameter Name" },
    {
      field: "Parametervalue",
      headerName: "Parameter value",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "Unit", headerName: "Unit of Measure", flex: 1 },
    { field: "ProductName", headerName: "", flex: 1 },
    { field: "Live", headerName: "Live value", flex: 1 },
    { field: "white", headerName: "White Status", flex: 1 },
  ];

  const rows = [
    {
      id: 1,
      ParameterName: "Draft",
      Parametervalue: "ibuprofen",
      Unit: "Tablet",
      ProductName: "",
      Live: "PC001",
      white: "",
    },
  ];

  const recipeId = useSelector((state) => state.RMS.RecipeTest.recipe.value);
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

  
  const apiResponse = {
    "Group 1": [
      {
        id: 1,
        TagName: "Parameter 1",
        Value: 100,
        unit: "kg",
        LiveValue: 95,
        Status: "OK",
      },
      {
        id: 2,
        TagName: "Parameter 2",
        Value: 200,
        unit: "m",
        LiveValue: 195,
        Status: "Warning",
      },
    ],
    "Group 2": [
      {
        id: 3,
        TagName: "Parameter 3",
        Value: 50,
        unit: "L",
        LiveValue: 48,
        Status: "OK",
      },
      {
        id: 4,
        TagName: "Parameter 4",
        Value: 150,
        unit: "g",
        LiveValue: 155,
        Status: "Error",
      },
    ],
  };
  const recipeIdDataMock = 
    {
      "StatusCode": 1,
      "Message": "",
      "ObjectResult": {
          "RecipeId": 2,
          "RecipeName": "string",
          "Description": "string",
          "Product": {
              "label": "12adfa",
              "value": 1
          },
          "Equipment": {
              "label": "BIN BLENDER",
              "value": 12063
          },
          "AMBR": {
              "label": "AMBR 1",
              "value": 1
          },
          "Template": {
              "label": "RMG Test Template 1",
              "value": 4
          },
          "CCNumber": "string",
          "Status": "Approved",
          "Groups": apiResponse
      }
  }
  
  return (
    <Box margin="20px">
      <Box>
        <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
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
              placeholder={isProductOptionsLoading ? "Loading Products" : "Select Product"}
              styles={colourStyles}
              onBlur={handleBlurForSelect("Product")}
            />
            {touched.Product &&
            (ProductOptions === undefined || ProductOptions.length === 0) ? (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                Please select equipment first
              </div>
            ) : (
              touched.Product &&
              errors.Product && (
                <div
                  style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
                >
                  {errors.Product}
                </div>
              )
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
            {touched.Recipe &&
            (RecipeOptions === undefined || RecipeOptions.length === 0) ? (
              <div
                style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
              >
                Please select equipment and product first
              </div>
            ) : (
              touched.Recipe &&
              errors.Recipe && (
                <div
                  style={{ color: "red", paddingBottom: 10, fontWeight: "500" }}
                >
                  {errors.Recipe}
                </div>
              )
            )}
          </Form.Group>

          <Form.Group as={Row} controlId="SamplingMethod">
            <Form.Label className="lblHdrclass required"></Form.Label>
            <p style={{ marginTop: "25px" }}>
              Communication Status: {displayStatus()}
            </p>
          </Form.Group>
        </Box>
        <Button
          variant="success"
          onClick={testConnection}
          style={{
            float: "right",
            marginTop: "-53px",
            position: "relative",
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
                handleSubmit();
                console.log(errors, "Errors");
                sendLoadRequest();
                // swal({
                //   title: "Complete !",
                //   text: "Tested Recipe Sucessfully!",
                //   icon: "success",
                //   timer: 5000,
                //   buttons: false,
                // });
              }}
              style={{
                float: "right",
              }}
            >
              Test
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default RecipeTest;
