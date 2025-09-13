/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: This React component allows users to view the history of actions performed on a recipe. It fetches and displays detailed information such as actions, timestamps, user IDs, user full names, and remarks. The component also retrieves recipe details including name, description, equipment, and product information for reference. Users can navigate through the history and return to the main view using the provided controls.
*/


import React, { useState, useEffect } from "react";
import { Form, Button, Row } from "react-bootstrap";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import UseApi from "../../CustomComponents/UseApi";
import CustomNoRowsOverlay from "../../CustomComponents/CustomNoRowsOverlay";
import { useSelector } from "react-redux";
import Select from "react-select";
import colourStyles from "../../CustomComponents/ColourStyles"

const ReviewHistoryForm = ({ setStep }) => {
  const [loading, setLoading] = useState(true);  // Set initial loading state to true

  const handleBack = () => {
    setStep("main");
  };

  const columns = [
    { field: 'Action', headerName: 'Action', flex: 1, width: 100},
    { field: 'Timestamp', headerName: 'Timestamp' ,flex: 1, width: 100},
    { field: 'User', headerName: 'User ID' ,flex: 1, width: 50 },
    { field: 'UserFullName', headerName: 'User Full Name', flex: 1, width: 100},
    { field: 'Remarks', headerName: 'Remarks',flex: 1, width: 300 },
  ];
  const RecipeId = useSelector((state) => state.RMS.RecipeID);
  // API call for History
  const { error: HistoryError, data: HistoryData1 } = UseApi(`Recipe/History/${RecipeId}`);
  const HistoryData=HistoryData1?.ObjectResult;
  // Update loading state when HistoryData is fetched
  useEffect(() => {
    if (HistoryData !== undefined) {
      setLoading(false);
    }
  }, [HistoryData]);
  const { error: recipeError, data: recipeData } = UseApi(`Recipe/${RecipeId}`);
  const RecipeRowData = recipeData?.ObjectResult;
  
  return (
    <Box className="ScrollContainer">
      <Form>
     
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
            type="text"
            name="RecipeName"
            placeholder="Enter Recipe Name"
            value={RecipeRowData?.RecipeName}
            readOnly
          />
         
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
            value={RecipeRowData?.Description}
            readOnly
          />
         
        </Form.Group>
        <Form.Group as={Row} controlId="Equipment">
          <Form.Label className="lblHdrclass required">Equipment</Form.Label>

          <Select
            value={RecipeRowData?.Equipment}
            placeholder="Select Equipment"
            styles={colourStyles}
            isDisabled
          />
        
        </Form.Group>
        <Form.Group as={Row} controlId="Product">
          <Form.Label className="lblHdrclass required">
            Product Name/Code
          </Form.Label>

          <Select
            value={RecipeRowData?.Product}
           
            placeholder="Select Product"
            styles={colourStyles}
            isDisabled
          />
          
        </Form.Group>
      </Box>
      
        <Box height="50vh" margin="20px">
          <DataGrid
            rows={HistoryData || []}  // Ensure rows is always an array
            columns={columns}
            getRowId={(row) => row.Timestamp} 
            loading={loading}
            components={{
              NoRowsOverlay: CustomNoRowsOverlay,
            }}
          />
        </Box>
        <Button variant="danger" style={{float:"right" ,marginRight:"20px"}} onClick={handleBack}>
          Back
        </Button>
      </Form>
    </Box>
  );
};

export default ReviewHistoryForm;
