import React, { useEffect, useState } from "react";
import useApiPut from "../../CustomComponents/UseApiPut";
import swal from "sweetalert";
import StepTwoComponent from "./StepTwoComponent";
import { useFormik } from "formik";

const ReviewStatusForm = ({ selectedRow, setStep }) => {
  const [approveStatus, setApproveStatus] = useState(null);
  const [rejectStatus, setRejectStatus] = useState(null);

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
        ParamValue: "450",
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
        ParamValue: "25",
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
        options: ["Low", "Medium", "High"],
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
  const formValues ={
    RecipeName:"Recipe-1",
    Description:"Some-desc",
    Equipment:{value:"Equip1", label:"Equip 1"},
    Product:{value:"Prod1", label:"Prod 1"},
    AMBR:{value:"AMBR1", label:"AMBR 1"},
    CCNumber:"CC-123",
  }
  const { setFieldValue } = useFormik({
    initialValues: formValues,
    onSubmit: (values) => {
      
      setStep("main");
    },
  });
  
  const { approveError, approveData } = useApiPut("Approve", approveStatus);
  const { rejectError, rejectData } = useApiPut("Reject", rejectStatus);

useEffect(()=>{
  if(approveData){
    swal({
      title: "Complete !",
      text: " Approved Recipe Sucessfully!",
      icon: "success",
      timer: 5000,
      buttons: false,
    });
  }
},[approveData]);

useEffect(()=>{
  if(rejectData){
    swal({
      title: "Complete !",
      text: " Rejected Recipe Sucessfully!",
      icon: "success",
      timer: 5000,
      buttons: false,
    });
  }
},[rejectData]);


const handleRejectClick = () =>{
  setRejectStatus({ RecipeId: selectedRow });
}

const handleApproveClick = () =>{
  setApproveStatus({ RecipeId: selectedRow });
}
  return (
    <StepTwoComponent
          values={formValues}
          //errors={errors}
          apiResponse={apiResponse}
          // EquipmentOptions={EquipmentOptions}
          // ProductOptions={ProductOptions}
          // AMBROptions={AMBROptions}
          // handleEquipmentChange={handleEquipmentChange}
          // handleProductChange={handleProductChange}
          // handleAMBRChange={handleAMBRChange}
          // handleActions={handleActions}
          // handleChange={handleChange}
          handleBackClick={handleRejectClick}
          handleSaveRecipe={handleApproveClick}
          setFieldValue={setFieldValue}
        />
  );
};

export default ReviewStatusForm;
