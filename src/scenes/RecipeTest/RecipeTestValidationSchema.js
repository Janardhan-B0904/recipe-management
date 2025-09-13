import * as Yup from "yup";

export const RecipeTestValidationSchema = Yup.object().shape({
  Product: Yup.array().min(1, "Please select Product").nullable(),
  Equipment: Yup.array().min(1, "Please select Equipment").nullable(),
  Recipe: Yup.array().min(1, "Please select Recipe").nullable(),
  BatchNumber: Yup.string().required("Please Enter Batch Number").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
  LotNumber: Yup.string().required("Please Enter Lot Number").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
});
