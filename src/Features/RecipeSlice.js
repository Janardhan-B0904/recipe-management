import { Create, Description } from "@mui/icons-material";
import { createSlice } from "@reduxjs/toolkit";
import { Validation } from "devextreme-react/cjs/gantt";

const initialState = {
  TemplateNme: "",
  Templates: [],
  GroupRowData: [],
  RecipeManagerRowData: [],
  GroupingRowData:[],
  AddGroupCount:0,
  Dependency:"",
  GroupNames: {} ,
  CreateSetone: {},
  ReviewData:{},
  RecipeManagerparamValue: {},
  TemplateId: "",
  ValidationCount:1,
  EditRowData: [],
  PropertyRowData: [],
  SelectedRowProperties: [],
  MainMenu: "",
  TableName: "",
  ActionName: "",
  SoureceStepValues :{},
  RecipeTemplate: {
    selectedTags: [],
    CCNumber: "",
    source: "",
    equipment: "",
    controlTypes: [],
  },
  RecipeID:"",
  RecipeManager: {
    recipeName: "",
    description: "",
    equipment: "",
    product: "",
    AMBR: "",
    CCNumber: "",
  },

  RecipeTest: {
    equipment: "",
    product: "",
    batchNumber: "",
    lotNumber: "",
    recipe: "",
  },
  RecipeLoad: {
    equipment: "",
    product: "",
    batchNumber: "",
    lotNumber: "",
    recipe: "",
  },
  Dynamicerrors:false,
};

const RecipeSlice = createSlice({
  name: "RMS",
  initialState,
  reducers: {
    AddTemplates: (state, action) => {
      state.Templates = action.payload;
    },
    AddTemplateNme: (state, action) => {
      state.TemplateNme = action.payload;
    },
    AddMainMenu: (state, action) => {
      state.MainMenu = action.payload;
    },
    AddSoureceStepValues: (state, action) => {
      state.SoureceStepValues = action.payload;
    },
    AddTemplateId: (state, action) => {
      state.TemplateId = action.payload;
    },
    AddTableName: (state, action) => {
      state.TableName = action.payload;
    },
    AddCreateSetone: (state, action) => {
      state.CreateSetone = action.payload;
    },
    AddReviewData: (state, action) => {
      state.ReviewData = action.payload;
    },

    AddRecipeManagerRowData: (state, action) => {
      state.RecipeManagerRowData = action.payload;
    },

    AddRecipeManagerparamValue: (state, action) => {
      state.RecipeManagerparamValue = action.payload;
    },
    AddEditRowData: (state, action) => {
      state.EditRowData = action.payload;
    },
    AddSelectedRowProperties: (state, action) => {
      state.SelectedRowProperties = action.payload;
    },

    AddActionName: (state, action) => {
      state.ActionName = action.payload;
    },
    AddGroupRowData: (state, action) => {
      state.GroupRowData = action.payload;
    },
    AddPropertyRowData: (state, action) => {
      state.PropertyRowData = action.payload;
    },
    
    AddGroupingRowData: (state, action) => {
      state.GroupingRowData = action.payload;
    },
    AddAddGroupCount: (state, action) => {
      state.AddGroupCount = action.payload;
    },
    AddGroupName: (state, action) => { // Add this reducer to set group names
      const { index, name } = action.payload;
      state.GroupNames[index] = name;
    },
    DeleteProperty: (state, action) => { // Add this reducer to delete a property based on the id
      const { id } = action.payload;
      delete state.GroupNames[id];
    },
    AddRecipeID: (state, action) => {
      state.RecipeID= action.payload;
    },
    UpdateSelectedTags: (state, action) => {
      state.RecipeTemplate.selectedTags = action.payload;
    },
    UpdateCCNumber: (state, action) => {
      const { target, payload } = action;
      if (target === "RecipeTemplate") {
        state.RecipeTemplate.CCNumber = action.payload;
      } else if (target === "RecipeManager") {
        state.RecipeManager.CCNumber = payload;
      }
    },
    UpdateSource: (state, action) => {
      state.RecipeTemplate.source = action.payload;
    },
    UpdateEquipment: (state, action) => {
      const { target, payload } = action;
      console.log(action, "action");
      if (target === "RecipeTemplate") {
        state.RecipeTemplate.equipment = payload;
      } else if (target === "RecipeTest") {
        state.RecipeTest.equipment = payload;
      } else if (target === "RecipeLoad") {
        state.RecipeLoad.equipment = payload;
      } else if (target === "RecipeManager") {
        state.RecipeManager.equipment = payload;
      }
    },
    UpdateProduct: (state, action) => {
      const { target, payload } = action;
      if (target === "RecipeLoad") {
        state.RecipeLoad.product = payload;
      } else if (target === "RecipeTest") {
        state.RecipeTest.product = payload;
      } else if (target === "RecipeManager") {
        state.RecipeManager.product = payload;
      }
    },
    UpdateControlTypes: (state, action) => {
      state.RecipeTemplate.controlTypes = action.payload;
    },
    UpdateAMBR: (state, action) => {
      state.RecipeManager.AMBR = action.payload;
    },
    AddDependency: (state, action) => {
      state.Dependency = action.payload;
    },
    UpdateRecipe: (state, action) => {
      const { target, payload } = action;
      if (target === "RecipeLoad") {
        state.RecipeLoad.recipe = payload;
      } else if (target === "RecipeTest") {
        state.RecipeTest.recipe = payload;
      }
    },
    UpdateValidationCount: (state, action) => {
      state.ValidationCount = action.payload;
    },
    UpdateDynamicerrors: (state, action) => {
      state.Dynamicerrors= action.payload;
    },
 
    ResetRecipeTest: (state) => {
      state.RecipeTest = {
        equipment: "",
        product: "",
        batchNumber: "",
        lotNumber: "",
        recipe: "",
      };
    },
    ResetRecipeLoad: (state) => {
      state.RecipeLoad = {
        equipment: "",
        product: "",
        batchNumber: "",
        lotNumber: "",
        recipe: "",
      };
    },
    ResetAddRecipeTemplate: (state) => {
      state.TemplateNme = initialState.TemplateNme;
      state.Templates = initialState.Templates;
      state.GroupRowData = initialState.GroupRowData;
      state.RecipeManagerRowData = initialState.RecipeManagerRowData;
      state.CreateSetone = initialState.CreateSetone;
      state.RecipeManagerparamValue = initialState.RecipeManagerparamValue;
      state.TemplateId = initialState.TemplateId;
      state.EditRowData = initialState.EditRowData;
      state.PropertyRowData = initialState.PropertyRowData;
      state.SelectedRowProperties = initialState.SelectedRowProperties;
      state.MainMenu = initialState.MainMenu;
      state.TableName = initialState.TableName;
      state.ActionName = initialState.ActionName;
      state.RecipeTemplate = initialState.RecipeTemplate;
      state.ValidationCount =initialState.ValidationCount;
      state.GroupingRowData=initialState.GroupingRowData;
      state.GroupNames=initialState.GroupNames
      state.AddGroupCount=initialState.AddGroupCount;
      state.SoureceStepValues=initialState.SoureceStepValues
    },

    ResetAddRecipeManger: (state) => {

      state.CreateSetone = initialState.CreateSetone;
      state.RecipeManagerRowData = initialState.RecipeManagerRowData;
      state.RecipeID = initialState.RecipeID;
      
    },
    ResetRecipeManagerRowData:(state)=>{
      state.RecipeManagerRowData = initialState.RecipeManagerRowData;
    },
    ResetGroupnames:(state)=>{
      state.GroupNames = initialState.GroupNames;
    }
  },
   

  
});


export const {
  AddTemplates,
  AddTemplateNme,
  AddCreateSetone,
  AddSubmenu,
  AddRecipeManagerparamValue,
  AddRecipeManagerRowData,
  AddTemplateId,
  AddTableName,
  AddEditRowData,
  AddSelectedRowProperties,
  AddActionName,
  AddMainMenu,
  AddGroupRowData,
  AddPropertyRowData,
  AddRecipeID,
  UpdateSelectedTags,
  UpdateCCNumber,
  UpdateEquipment,
  UpdateSource,
  UpdateControlTypes,
  UpdateProduct,
  UpdateAMBR,
  AddDependency,
  UpdateValidationCount,
  ResetRecipeTest,
  ResetRecipeLoad,
  ResetAddRecipeTemplate,
  AddAddGroupCount,
  AddReviewData,
    AddGroupingRowData,
    AddGroupName,
    AddSoureceStepValues,
    ResetAddRecipeManger,
    DeleteProperty,
    ResetRecipeManagerRowData,
    ResetGroupnames,
    UpdateDynamicerrors
} = RecipeSlice.actions;

  



export default RecipeSlice.reducer;
