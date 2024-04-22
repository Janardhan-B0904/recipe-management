import * as Yup from "yup";

export const TagSelectionValidationSchema = Yup.object().shape({
  Source: Yup.array().min(1, "Please select Sources").nullable(),
  equipments: Yup.array().min(1, "Please select Equipments").nullable(),
  InputType: Yup.array().min(1, "Please select Input Type").nullable(),
  Description: Yup.string()
    .required("Please Enter Description"),
    UnitofMeasure: Yup.string()
    .required("Please Enter Unit of Measure"),
    Maximumvalue: Yup.string()
    .required("Please Enter Minumu value").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
    Minimumvalue: Yup.string()
    .required("Please Enter Minimum value").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
  Ccno: Yup.string()
    .required("Please Enter Ccno")
    .matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
});
