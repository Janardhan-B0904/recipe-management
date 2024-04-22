import * as Yup from "yup";

export const TagSelectionValidationSchema = Yup.object().shape({
  Source: Yup.array().min(1, "Please select Sources").nullable(),
  equipments: Yup.array().min(1, "Please select Equipments").nullable(),
  Ccno: Yup.string()
    .required("Please Enter Ccno")
    .matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
});
