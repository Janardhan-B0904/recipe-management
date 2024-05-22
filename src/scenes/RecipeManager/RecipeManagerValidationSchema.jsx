import * as Yup from "yup";

export const RecipeManagerValidationSchema = Yup.object().shape({
  Product: Yup.array().min(1, "Please select Product").nullable(),
  Equipment: Yup.array().min(1, "Please select Equipment").nullable(),
  AMBR: Yup.array().min(1, "Please select Associated Master Batch Record").nullable(),
  Template: Yup.array().min(1, "Please select Recipe Template").nullable(),
  RecipeName: Yup.string().required("Please Enter Recipe Name").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
  Description: Yup.string().required("Please Enter Description").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
  CCNumber: Yup.string().required("Please Enter CC Number").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
});
