import * as Yup from "yup";

export const TagSelectionValidationSchema = Yup.object().shape({
  Source: Yup.array().min(1, "Please select Sources").nullable(),
  equipments: Yup.array().min(1, "Please select Equipments").nullable(),
  InputType: Yup.array().min(1, "Please select Input Type").nullable(),
  Description: Yup.string()
    .required("Please Enter Description"),
    UnitofMeasure: Yup.string()
    .required("Enter Unit of Measure"),
    MinimumValue: Yup.string()
    .required("Please Enter Minimum value").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
    
    Maximumvalue: Yup.string()
    .required("Please Enter Minumu value").matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
    DetailInputType:Yup.array().min(1, "Please select Input Type").nullable(),
    AgreetoTerms: Yup.boolean().oneOf([true], "You must accept the terms and conditions"),
    UploadPicture: Yup.mixed().test(
      "fileSize",
      "File is too large",
      (value) => value && value.size <= 1024 * 1024 * 5 // 5 MB
    ),
    Ccno: Yup.string()
    .required("Please Enter Ccno")
    .matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
});
