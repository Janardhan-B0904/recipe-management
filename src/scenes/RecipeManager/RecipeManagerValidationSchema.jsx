/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: Defines the validation schema for the Recipe Manager component.
*/


import * as Yup from 'yup';

export const RecipeManagerValidationSchema = Yup.object().shape({
  Equipment: Yup.object().required('Equipment is required'),
  Product: Yup.object().required('Product is required'),
  Template: Yup.object().required('Template is required'),
  AMBR: Yup.object().required('AMBR is required'),
  RecipeName: Yup.string().required("Please Enter Recipe Name").matches(/^[a-zA-Z0-9 ._\-\/]+$/, "Allow Only Alphanumeric with ( ._-/)"),
  Description: Yup.string().required("Please Enter Description").matches(/^[a-zA-Z0-9 ._\-\/]+$/, "Allow Only Alphanumeric with ( ._-/)"),
  CCNumber: Yup.string().required("Please Enter CC Number").matches(/^[a-zA-Z0-9 ._\-\/]+$/, "Allow Only Alphanumeric with ( ._-/)"),
});
