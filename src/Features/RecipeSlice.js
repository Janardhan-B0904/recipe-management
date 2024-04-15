import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  Templates:[],
  Submenu: "",
  TableName:"",
  ActionName:"",
};

const RecipeSlice = createSlice({
  name:'RMS',
  initialState,
  reducers: {
    AddTemplates: (state, action) => {
      state.Templates = action.payload;
    },
    AddSubmenu: (state, action) => {
      state.Submenu = action.payload;
    },
    AddTableName: (state, action) => {
      state.TableName = action.payload;
    },
    AddActionName: (state, action) => {
      state.ActionName = action.payload;
    },

  },
});

export const { AddTemplates, AddSubmenu,AddTableName,AddActionName } = RecipeSlice.actions;

export default RecipeSlice.reducer;
