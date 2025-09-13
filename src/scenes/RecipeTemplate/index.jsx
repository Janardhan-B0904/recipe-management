/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: This React component renders a grid table displaying recipe templates with columns like Template ID, Template Name, Source Name, Base, and Version. Users can perform actions such as creation, duplication, and editing based on the selected template. It dynamically updates UI components like TagSelection and EditRecipeTemplate based on user interactions and Redux state changes. Data is fetched from an API endpoint using Axios and managed through Redux for state management.
*/

import { Box, Button, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataInvoices } from "../../data/mockData";
import Header from "../../components/Header";
import axios from "axios";
import { RecipeAPI, RecipeBaseUrl } from "../../RecipeApi/RecipeAPI";
import { useEffect, useState } from "react";
import TagSelection from "../TagSelection";
import { useDispatch, useSelector } from "react-redux";
import { AddEditRowData, AddSubmenu, AddTemplateId, AddTemplates } from "../../Features/RecipeSlice";
import UseApi from "../../CustomComponents/UseApi";
import EditRecipeTemplate from "../TagSelection/EditRecipeTemplate";

const RecipeTemplates = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const colors = tokens(theme.palette.mode);
  const [TemplateId, setTemplateId] = useState(0);
  const [EditTemplate, setEditTemplate] = useState(false);
  const [Create, setCreate] = useState(false);
  const rows = [
    {
      id: 1,
      TemplateId: "T-001",
      TemplateName: "Template Alpha",
      SourceName: "Source One",
      Base: "Base 1",
      Version: "1.0",
    },
    {
      id: 2,
      TemplateId: "T-002",
      TemplateName: "Template Beta",
      SourceName: "Source Two",
      Base: "Base 2",
      Version: "1.1",
    },
    {
      id: 3,
      TemplateId: "T-003",
      TemplateName: "Template Gamma",
      SourceName: "Source Three",
      Base: "Base 1",
      Version: "1.2",
    },
    {
      id: 4,
      TemplateId: "T-004",
      TemplateName: "Template Delta",
      SourceName: "Source Four",
      Base: "Base 3",
      Version: "2.0",
    },
    {
      id: 5,
      TemplateId: "T-005",
      TemplateName: "Template Epsilon",
      SourceName: "Source Five",
      Base: "Base 2",
      Version: "2.1",
    },
    {
      id: 6,
      TemplateId: "T-006",
      TemplateName: "Template Zeta",
      SourceName: "Source Six",
      Base: "Base 3",
      Version: "2.2",
    },
  ];
  
  const [TemplateRowData, setTemplateRowData] = useState(rows);
  
  // Define columns for the DataGrid
  const columns = [
    { field: "TemplateId", headerName: "Template ID" },
    {
      field: "TemplateName",
      headerName: "Template Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "SourceName", headerName: "Source Name", flex: 1 },
    { field: "Base", headerName: "Base", flex: 1 },
    { field: "Version", headerName: "Version", flex: 1 },
  ];

  // Function to extract row ID
  const getRowId = (row) => row.TemplateId;

  // Fetch recipe templates from API
  const getRecipes = async () => {
    const url = `${RecipeBaseUrl}Templates`;
    const response = await axios.get(url);
    setTemplateRowData(response?.data?.ObjectResult); // Update state with fetched data
  };

  useEffect(() => {
    getRecipes();
  }, []); // Fetch data on component mount

  // Handle row selection change in DataGrid
  const handleRowSelectionChange = (selectionModel) => {
    const selectedRowId = selectionModel[0];
    setTemplateId(selectedRowId);
    dispatch(AddTemplateId(selectedRowId));
  };

  // Update Redux state with fetched data
  useEffect(() => {
    if (TemplateRowData) {
      dispatch(AddEditRowData(TemplateRowData));
    }
    dispatch(AddTemplates(TemplateRowData));
  }, [TemplateRowData, dispatch]);

  return (
    <Box marginLeft="20px">
      <Box>
        {Create ? (
          <TagSelection />
        ) : (
          <>
            {EditTemplate ? (
              <EditRecipeTemplate />
            ) : (
              <>
                <Box
                  display="flex"
                  alignItems="baseline"
                  justifyContent="space-between"
                >
                  <Header
                    title="RECIPE TEMPLATES"
                    subtitle="List of Recipe Templates"
                  />
                  <Box display="flex" gap="10px" marginRight="20px">
                    <Button
                      color="secondary"
                      variant="contained"
                      disabled={!TemplateId}
                      onClick={() => {
                        setEditTemplate(true);
                      }}
                    >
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
                <Box m="0 0 0 0" height="75vh">
                  <div style={{ height: "90%", width: "100%" }}>
                    {TemplateRowData && (
                      <DataGrid
                        rows={TemplateRowData}
                        columns={columns}
                        pageSize={5}
                        checkboxSelection
                        getRowId={getRowId}
                        onRowSelectionModelChange={handleRowSelectionChange}
                        slots={{ toolbar: GridToolbar }}
                      />
                    )}
                  </div>
                </Box>
              </>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

export default RecipeTemplates;
