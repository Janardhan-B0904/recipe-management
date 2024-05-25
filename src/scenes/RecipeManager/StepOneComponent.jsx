import React, { useState } from "react";
import { Form, Button, Row } from "react-bootstrap";
import { Box } from "@mui/material";
import Select from "react-select";
import colourStyles from "../../CustomComponents/ColourStyles"
import GeneralParamValueInput from "../../CustomComponents/GeneralParamValueInput"
import { Formik, useFormikContext } from "formik";
import useApiPut from "../../CustomComponents/UseApiPut";
import UseApi from "../../CustomComponents/UseApi";
import { useDispatch, useSelector } from "react-redux";
import { AddCreateSetone } from "../../Features/RecipeSlice";


const apiResponse = {
  "Group 1": [
    {
      TagName: "Speed",
      TagAddress: "T001",
      type: "dropdown",
      name: "BlenderSpeed",
      options: ["Low", "Medium", "High"],
      ParamValue: "Medium",
      values: {
        Description: "Measure speed",
        UnitofMeasure: "RPM",
        Minimumvalue: "100",
        Maximumvalue: "1000"
      }
    },
    {
      TagName: "Temperature",
      TagAddress: "T002",
      type: "text",
      name: "TemperatureControl",
      options: "",
      ParamValue: "",
      values: {
        Description: "Measure temperature",
        UnitofMeasure: "°C",
        Minimumvalue: "0",
        Maximumvalue: "1000"
      }
    }
  ],
  "Group 2": [
    {
      TagName: "Pressure",
      TagAddress: "T003",
      type: "text",
      name: "PressureSensor",
      options: "",
      ParamValue: "",
      values: {
        Description: "Measure pressure",
        UnitofMeasure: "psi",
        Minimumvalue: "0",
        Maximumvalue: "50"
      }
    },
    {
      TagName: "Flow",
      TagAddress: "T004",
      type: "dropdown",
      name: "FlowRate",
      options: ["1", "2", "3"],
      ParamValue: "5",
      values: {
        Description: "Measure flow rate",
        UnitofMeasure: "L/min",
        Minimumvalue: "0",
        Maximumvalue: "10"
      }
    }
  ]
};
const EditData ={

}
const  StepOneComponent = ({handleNextClick,handleExitCreate, recipeData}) => {
 
  const [values, setValues] = useState({
    Product: [],
    Equipment: [],
    RecipeName: "",
    Description: "",
    Template: [],
    AMBR: [],
    CCNumber: "",
    isRecipeVisible:false,
  });
const {Product,Equipment,RecipeName,Description,Template,AMBR,CCNumber,isRecipeVisible}=values
const dispatch =useDispatch();

  const [errors, setErrors] = useState({});
  const txthandleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value.replace(/  +/g, " "),
    }));
  };

  const ValidateRecipeName = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z\s]+([-_0-9a-zA-Z\s]+)*[-_0-9a-zA-Z\s]$/;
    if (!RecipeName) {
      errorMsg = "Please enter Template Name.";
    } else if (!textpattern.test(RecipeName)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };

  const ValidateDescription = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z0-9\s/_-]+$/;
    if (!Description) {
      errorMsg = "Please enter Description.";
    } else if (!textpattern.test(Description)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };
  const ValidateCCNumber = () => {
    let errorMsg = "";
    const textpattern = /^[a-zA-Z0-9\s/_-]+$/;
    if (!CCNumber) {
      errorMsg = "Please enter Change Control Number.";
    } else if (!textpattern.test(CCNumber)) {
      errorMsg = "Allow only alphanumeric.";
    }
    return errorMsg;
  };
  const ValidateProduct = () => {
    let errorMsg = "";
    if (Product?.length === 0) {
      errorMsg = "Please select Product.";
    }
    return errorMsg;
  };
  const ValidateEquipment = () => {
    let errorMsg = "";
    if (Equipment?.length === 0) {
      errorMsg = "Please select Equipment.";
    }
    return errorMsg;
  };
  const ValidateTemplate = () => {
    let errorMsg = "";
    if (Template?.length === 0) {
      errorMsg = "Please select Equipment.";
    }
    return errorMsg;
  };
  const ValidateAMBR = () => {
    let errorMsg = "";
    if (AMBR?.length === 0) {
      errorMsg = "Please select AMBR.";
    }
    return errorMsg;
  };

 //Api calls
  // Equipment
  const { error: EquipmentError, data: EquipmentData } = UseApi("Equipments");
  const EquipmentOptions = EquipmentData?.ObjectResult.map((item) => ({
    value: item.EquipmentId,
    label: item.EquipmentName,
  }));
  // Product
  const equipmentId = useSelector((state) => state.RMS.RecipeManager.equipment.value);
  const { error: ProductError, data: ProductData } = UseApi("Products", { equipmentId });
 
 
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
  // Template
  const { error: TemplateError, data: TemplateData } = UseApi("Templates");

  const TemplateOptions = TemplateData?.ObjectResult.map((item) => {
    console.log('Template item:', item.TemplateName);
    return {
      value: item.TemplateId,
      label: item.TemplateName,
    };
  });

  // const { archiveRecipeError, archiveRecipeData } = useApiPut(
  //   "ArchiveRecipe", 
  //   archiveRecipe
  // );

  //handleChanges


  const handleRecipeManager = (e) => {
    const { name } = e.target;
    let errorMsg = "";

    switch (name) {
      case "RecipeName":
        errorMsg = ValidateRecipeName();
        break;
      case "Product":
        errorMsg = ValidateProduct();
        break;
      case "Equipment":
        errorMsg = ValidateEquipment();
        break;
         case "Template":
        errorMsg = ValidateTemplate();
        break;
      case "Description":
        errorMsg = ValidateDescription();
        break;
        case "AMBR":
          errorMsg = ValidateAMBR();
          break;
        case "CCNumber":
          errorMsg = ValidateCCNumber();
          break;
      default:
        break;
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: errorMsg,
    }));
  };
  const isValid = (errors) => {
    return Object.values(errors).every((error) => !error);
  };

  const handleFormRecipeValidation = () => {
    let errors = {};
    errors.RecipeName = ValidateRecipeName();
    errors.Product = ValidateProduct();
    errors.Equipment = ValidateEquipment();
    errors.Description = ValidateDescription();
    errors.AMBR = ValidateAMBR();
    errors.CCNumber = ValidateCCNumber();
    errors.Template = ValidateTemplate();
    setErrors(errors);
    return errors;
  };

  const handleRecipeOneSubmit = (event) => {
    event.preventDefault();
    handleFormRecipeValidation()
    let errors = handleFormRecipeValidation();
    console.log(errors, "errors");
    if (isValid(errors)) {
      handleNextClick();
      dispatch(AddCreateSetone(values))
    }
    console.log(isValid);
  };
console.log(JSON.stringify(values),"errors");
  return (
    <Form onSubmit={Formik.handleSubmit}>
      <Box className="ScrollContainer">
        <Box display="grid" gridTemplateColumns="repeat(4, 1fr)" gap={2}>

          <Form.Group as={Row} controlId="RecipeName">
            <Form.Label className="lblHdrclass required">Recipe Name</Form.Label>

            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              type="text"
              name="RecipeName"
              placeholder="Enter Recipe Name"
              value={RecipeName}
              onChange={txthandleChange}
              onKeyUp={handleRecipeManager}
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
            <Form.Label className="lblHdrclass required">Description</Form.Label>

            <Form.Control
              style={{ marginLeft: "10px", width: "97%" }}
              width="90%"
              type="text"
              name="Description"
              placeholder="Enter Description"
              value={Description}
              onChange={txthandleChange}
              onKeyUp={handleRecipeManager}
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
            <Form.Label className="lblHdrclass required">Equipment</Form.Label>
            <Select
              options={EquipmentOptions}
              onChange={(selectedOption) =>
                setValues((prevValues) => ({
                  ...prevValues,
                  Equipment: selectedOption,
                }))
              }
              value={Equipment}
              onBlur={(e) =>
                handleRecipeManager({ target: { name: "Equipment" } })
              }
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
              value={Product}
              onChange={(selectedOption) =>
                setValues((prevValues) => ({
                  ...prevValues,
                  Product: selectedOption,
                }))
              }
              onBlur={(e) =>
                handleRecipeManager({ target: { name: "Product" } })
              }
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
          <Form.Group as={Row} controlId="Template">
            <Form.Label className="lblHdrclass required">
              Recipe Template
            </Form.Label>

            <Select
              options={TemplateOptions}
              value={Template}
              onChange={(selectedOption) =>
                setValues((prevValues) => ({
                  ...prevValues,
                  Template: selectedOption,
                  isRecipeVisible:true
                }))
              }
              onBlur={(e) =>
                handleRecipeManager({ target: { name: "Template" } })
              }
              placeholder="Select Template"
              styles={colourStyles}
            />
            {errors.Template ? (
              <div
                style={{
                  color: "red",
                  paddingBottom: 10,
                  fontWeight: "500",
                }}
              >
                {errors.Template}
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
              value={AMBR}
              onChange={(selectedOption) =>
                setValues((prevValues) => ({
                  ...prevValues,
                  AMBR: selectedOption,
                }))
              }
              onBlur={(e) =>
                handleRecipeManager({ target: { name: "AMBR" } })
              }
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
              value={CCNumber}
              onChange={txthandleChange}
              onKeyUp={handleRecipeManager}
              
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
          {isRecipeVisible && (<GeneralParamValueInput  apiResponse={apiResponse}  />)}
        </Box>

        <Box
          // display="flex"
          // flexDirection="row-reverse"
          alignItems="baseline"
          // justifyContent="space-between"
          gap={10}
        >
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
            onClick={
              handleRecipeOneSubmit
            }
          >
            Next
          </Button>
          <Button
            variant="danger"
            style={{
              width: "100px",
              float: "right",
              margin: "2px",
            }}
            onClick={() => {
             handleExitCreate();
            }}
          >
            Exit
          </Button>

        </Box>
      </Box>
    </Form>
  );
}

export default StepOneComponent;
