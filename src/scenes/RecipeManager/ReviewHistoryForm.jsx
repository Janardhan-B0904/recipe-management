import React from "react";
import { Form, Button} from "react-bootstrap";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

const ReviewHistoryForm = ({ setStep }) => {
  const handleBack = () => {
    setStep("main");
  };

  return (
    <Box className="ScrollContainer">
      <Form>
        {/* Review history form fields */}
        <Button variant="danger" onClick={handleBack}>
          Back
        </Button>
        <Box height="50vh" margin="20px">
          <DataGrid rows={[]} columns={[]} />
        </Box>
      </Form>
    </Box>
  );
};

export default ReviewHistoryForm;
