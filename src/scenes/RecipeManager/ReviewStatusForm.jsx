/* 
  author :Janardhan B, 
 description : user can review the data and  Approve or Reject  the status  for the particular Recipe 
 Time Stamp :19/6/2024

*/
import React, { useEffect, useState } from "react";
import useApiPut from "../../CustomComponents/UseApiPut";
import swal from "sweetalert";
import StepTwoComponent from "./StepTwoComponent";
import { useFormik } from "formik";
import { useSelector } from "react-redux";
import UseApi from "../../CustomComponents/UseApi";
import axios from "axios";

const ReviewStatusForm = ({ selectedRow, setStep }) => {
  const formValues = {
    RecipeName: "Recipe-1",
    Description: "Some-desc",
    Equipment: { value: "Equip1", label: "Equip 1" },
    Product: { value: "Prod1", label: "Prod 1" },
    AMBR: { value: "AMBR1", label: "AMBR 1" },
    CCNumber: "CC-123",
  };
  const { setFieldValue } = useFormik({
    initialValues: formValues,
    onSubmit: (values) => {
      setStep("main");
    },
  });
  const apiResponse = {
    "Group 1": [
      {
        "TagName": "Speed",
        "TagAddress": "T001",
        "type": "dropdown",
        "name": "BlenderSpeed",
        "options": ["Low", "Medium", "High"],
        "ParamValue": "Medium",
        "values": {
          "Description": "Measure speed",
          "UnitofMeasure": "RPM",
          "Minimumvalue": "100",
          "Maximumvalue": "1000"
        }
      },
      {
        "TagName": "Temperature",
        "TagAddress": "T002",
        "type": "text",
        "name": "TemperatureControl",
        "options": "",
        "ParamValue": "450",
        "values": {
          "Description": "Measure temperature",
          "UnitofMeasure": "°C",
          "Minimumvalue": "0",
          "Maximumvalue": "1000"
        }
      }
    ],
    "Group 2": [
      {
        "TagName": "Pressure",
        "TagAddress": "T003",
        "type": "checkbox",
        "name": "PressureSensor",
        "options": "",
        "ParamValue": "1",
        "values": {
          "Description": "Measure pressure",
          "UnitofMeasure": "psi",
          "Minimumvalue": "0",
          "Maximumvalue": "50"
        }
      },
      {
        "TagName": "Flow",
        "TagAddress": "T004",
        "type": "dropdown",
        "name": "FlowRate",
        "options": ["Low", "Medium", "High"],
        "ParamValue": "Medium",
        "values": {
          "Description": "Measure flow rate",
          "UnitofMeasure": "L/min",
          "Minimumvalue": "0",
          "Maximumvalue": "10"
        }
      }
    ]
  };
  const RecipeId = useSelector((state) => state.RMS.RecipeID);
  const { error: recipeError, data: recipeData } = UseApi(`Recipe/${RecipeId}`);
  const RecipeRowData = recipeData?.ObjectResult;

  const rejectStatus = {
    recipeId: RecipeId,
    userId: 0,
  };

  const handleExitCreate = () => {
    setStep("main");
    // dispatch(ResetAddRecipeManger())
  };

  

  const handleApproveClick = async () => {
    const approveStatus = {
      recipeId: RecipeId,
      userId: 0,
    };

    const response = await axios.put(
      `http://ec2-15-207-209-96.ap-south-1.compute.amazonaws.com:16700/api/Recipe/Approve`,
      approveStatus
    );

    const approveData = response.data;

    if (approveData.StatusCode === 1) {
      swal({
        title: "Complete!",
        text: "Approved Recipe Successfully!",
        icon: "success",
        timer: 5000,
        buttons: false,
      });
    } else {
      swal({
        title: "Error!",
        text: "An error occurred while approving the recipe. Please try again later.",
        icon: "error",
        timer: 5000,
        buttons: false,
      });
    }
  };
  const handleRejectClick = async () => {
    const RejectStatus = {
      recipeId: RecipeId,
      userId: 0,
    };

    const response = await axios.put(
      `http://ec2-15-207-209-96.ap-south-1.compute.amazonaws.com:16700/api/Recipe/Approve`,
      RejectStatus
    );

    const RejectData = response.data;

    if (RejectData.StatusCode === 1) {
      swal({
        title: "Complete!",
        text: "Rejected Recipe Successfully!",
        icon: "success",
        timer: 5000,
        buttons: false,
      });
    } else {
      swal({
        title: "Error!",
        text: "An error occurred while approving the recipe. Please try again later.",
        icon: "error",
        timer: 5000,
        buttons: false,
      });
    }
  };
  const StepOneCreation = useSelector((state) => state.RMS.ReviewData);
  return (
    <StepTwoComponent
      values={formValues}
      //errors={errors}
      apiResponse={apiResponse}
      Review={true}
      StepOneCreation={RecipeRowData}
      // EquipmentOptions={EquipmentOptions}
      // ProductOptions={ProductOptions}
      // AMBROptions={AMBROptions}
      // handleEquipmentChange={handleEquipmentChange}
      // handleProductChange={handleProductChange}
      // handleAMBRChange={handleAMBRChange}
      // handleActions={handleActions}
      // handleChange={handleChange}
      handleExitCreate={handleExitCreate}
      handleBackClick={handleRejectClick}
      handleSaveRecipe={handleApproveClick}
      setFieldValue={setFieldValue}
    />
  );
};

export default ReviewStatusForm;
