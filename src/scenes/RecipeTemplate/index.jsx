/* 
  author :Janardhan B, 
 description : creating the Grid table with craetion and  dupliacte action based action Ui will render
 Time Stamp :19/6/2024

*/
import { Box, Button, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { mockDataInvoices } from "../../data/mockData";
import Header from "../../components/Header";
import axios from "axios";
import { RecipeAPI } from "../../RecipeApi/RecipeAPI";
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
  const [TemplateRowData, setTemplateRowData] = useState(null);
  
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
  const getRowId = (row) => row.TemplateId;

  // const { error: error, data: Templatedata } = UseApi("Templates");
  // const TemplateRowData = Templatedata?.ObjectResult;
  const StepDependency = useSelector((state) => state.RMS.Dependency);
  const getRecipes = async () => {
    const url =
      "https://4mb6nsna60.execute-api.ap-south-1.amazonaws.com/dev/api/Templates";
    const response = await axios.get(url);
    setTemplateRowData(response?.data?.ObjectResult); // update the state with the fetched data
  };
  useEffect(() => {
    getRecipes();
  }, [StepDependency]);


  const handleRowSelectionChange = (selectionModel) => {
    const selectedRowId = selectionModel[0];
    setTemplateId(selectedRowId)
  dispatch(AddTemplateId(selectedRowId))
  };
  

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
                    <Button color="secondary" variant="contained" disabled={TemplateId ? false :true}  onClick={() => {
                        setEditTemplate(true);
                      }}>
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
