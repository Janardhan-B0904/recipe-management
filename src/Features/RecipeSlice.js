import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  Templates:[],
  MainMenu: "",
  TableName:"",
  ActionName:"",
  RecipeTemplate: {
    selectedTags: [],
    CCNumber: "",
    source: "",
    equipment: "",
    controlTypes:[]
  }
};

const RecipeSlice = createSlice({
  name:'RMS',
  initialState,
  reducers: {
    AddTemplates: (state, action) => {
      state.Templates = action.payload;
    },
    AddMainMenu: (state, action) => {
      state.MainMenu = action.payload;
    },
    AddTableName: (state, action) => {
      state.TableName = action.payload;
    },
    AddActionName: (state, action) => {
      state.ActionName = action.payload;
    },
    UpdateSelectedTags: (state, action) => {
      state.RecipeTemplate.selectedTags = action.payload;
    },
    UpdateCCNumber: (state, action) => {
      state.RecipeTemplate.CCNumber = action.payload;
    },
    UpdateSource: (state, action) => {
      state.RecipeTemplate.source = action.payload;
    },
    UpdateEquipment: (state, action) => {
      state.RecipeTemplate.equipment = action.payload;
    },
    UpdateControlTypes: (state, action) => {
      state.RecipeTemplate.controlTypes = action.payload;
    },
  },
});

export const { AddTemplates, AddSubmenu,AddTableName,AddActionName,AddMainMenu,UpdateSelectedTags, 
  UpdateCCNumber, UpdateEquipment, UpdateSource,UpdateControlTypes } = RecipeSlice.actions;

export default RecipeSlice.reducer;
