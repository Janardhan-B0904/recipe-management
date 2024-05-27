import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import UseApi from "../../CustomComponents/UseApi";
import CustomNoRowsOverlay from "../../CustomComponents/CustomNoRowsOverlay";

const ReviewHistoryForm = ({ setStep }) => {
  const [loading, setLoading] = useState(false);
  const handleBack = () => {
    setStep("main");
  };
  const columns = [
    //{ field: 'id', headerName: 'ID', width: 90 },
    { field: 'Action', headerName: 'Action' },
    { field: 'Timestamp', headerName: 'Timestamp' },
    { field: 'User', headerName: 'User ID'},
    { field: 'UserFullName', headerName: 'User Full Name'},
    { field: 'Remarks', headerName: 'Remarks' },
];
  //API calls
  //History
  const { error: HistoryError, data: HistoryData } = UseApi("Recipes/History");
console.log(JSON.stringify(HistoryData),"HistoryData");
  return (
    <Box className="ScrollContainer">
      <Form>
        {/* Review history form fields */}
        <Button variant="danger" onClick={handleBack}>
          Back
        </Button>
        <Box height="50vh" margin="20px">
          <DataGrid
            rows={HistoryData}
            columns={columns}
            loading={loading}
            components={{
              NoRowsOverlay: CustomNoRowsOverlay,
            }} />
        </Box>
      </Form>
    </Box>
  );
};

export default ReviewHistoryForm;
