import { Box, Button, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataInvoices } from "../../data/mockData";
import Header from "../../components/Header";
import axios from "axios";
import { RecipeAPI } from "../../RecipeApi/RecipeAPI";
import { useEffect, useState } from "react";
import TagSelection from "../TagSelection";
import { useDispatch } from "react-redux";
import { AddSubmenu, AddTemplates } from "../../Features/RecipeSlice";

const RecipeTemplates = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const colors = tokens(theme.palette.mode);
  const [responseData, setResponseData] = useState([]);
  const [Create, setCreate] = useState(false);
  const columns = [
    { field: "TemplateId", headerName: "Template ID" },
    { field: "TemplateName", headerName: "Template Name", flex: 1, cellClassName: "name-column--cell" },
    { field: "SourceName", headerName: "Source Name", flex: 1 },
    { field: "Base", headerName: "Base", flex: 1 },
    { field: "Version", headerName: "Version", flex: 1 },
  ];
  
  const rows = [
    {
      id: 1,
      TemplateId: 1,
      TemplateName: "Template 1",
      SourceName: "RetroN21", 
      Base: "Template 1",
      Version: "1"
    },
    {
      id: 2,
      TemplateId: 2,
      TemplateName: "Template 2",
      SourceName: "RetroN21", 
      Base: "Template 2",
      Version: "1"
    },
    {
      id: 3,
      TemplateId: 3,
      TemplateName: "Template 3",
      SourceName: "RetroN21", 
      Base: "Template 1",
      Version: "3"
    }
  ];

  const fetchData = async () => {
    try {
      const response = await axios.get("https://ywqqcim8yf.execute-api.us-east-1.amazonaws.com/dev/api/Templates");
      const objectResult = response.data; // Extract objectResult from response data
      setResponseData(objectResult); // Assign objectResult to state
      console.log(objectResult[0], "objectResult");
    } catch (error) {
      console.error("Error:", error);
    }
  };
  
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <Box marginLeft="20px">
      <Box>
        {Create ? (
          <TagSelection />
        ) : (
          <>
            <Box
              display="flex"
              alignItems="baseline"
              justifyContent="space-between"
            >
              <Header
                title="RECIPE MANAGEMENT"
                subtitle="List of Recipe Managements"
              />
              <Box display="flex" gap="10px" marginRight="20px">
                <Button color="secondary" variant="contained">
                  Duplicate
                </Button>
                <Button
                  color="secondary"
                  variant="contained"
                  onClick={() => {
                    setCreate(true);
                  }}
                >
                  Create
                </Button>
              </Box>
            </Box>
            <Box
              m="0 0 0 0"
              height="75vh"
             
            >
              <div style={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={5}
        checkboxSelection
      />
    </div>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default RecipeTemplates;
