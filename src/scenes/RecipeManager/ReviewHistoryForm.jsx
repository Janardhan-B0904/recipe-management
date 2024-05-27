import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import UseApi from "../../CustomComponents/UseApi";
import CustomNoRowsOverlay from "../../CustomComponents/CustomNoRowsOverlay";

const ReviewHistoryForm = ({ setStep, recipeId }) => {
  const [loading, setLoading] = useState(false);
  const handleBack = () => {
    setStep("main");
  };

  //API calls
  //History
  const { error: HistoryError, data: HistoryData } = UseApi(`Recipes/History/${recipeId}`, {}, true);

  return (
    <Box className="ScrollContainer">
      <Form>
        {/* Review history form fields */}
        <Button variant="danger" onClick={handleBack}>
          Back
        </Button>
        <Box height="50vh" margin="20px">
          <DataGrid
            rows={[]}
            columns={[]}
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
