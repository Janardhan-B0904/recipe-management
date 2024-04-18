import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  Templates:[],
  MainMenu: "",
  TableName:"",
  ActionName:"",
  SelectedTags:[]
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
      state.SelectedTags = action.payload;
    },
  },
});

export const { AddTemplates, AddSubmenu,AddTableName,AddActionName,AddMainMenu,UpdateSelectedTags } = RecipeSlice.actions;

export default RecipeSlice.reducer;
