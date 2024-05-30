import * as Yup from "yup";

export const TagSelectionValidationSchema = Yup.object().shape({
  TemplateName: Yup.string().required("Enter Template Name"),
  Source: Yup.array().min(1, "Please select Sources").nullable(),
  equipments: Yup.array().min(1, "Please select Equipments").nullable(),
  InputType: Yup.array().min(1, "Please select Input Type").nullable(),
  Description: Yup.string().required("Please Enter Description"),
  UnitofMeasure: Yup.string().required("Enter Unit of Measure"),
  DecimalPlaces: Yup.string()
    .required("Enter Number of Decimal Places")
    .matches(/^[0-9]+$/, "Allow Only Numbers"),
  MinimumValue: Yup.string()
    .required("Please Enter Minimum value")
    .matches(/^[0-9]+$/, "Allow Only Numbers"),
    Maximumvalue: Yup.string()
    .required("Please Enter Maximum value")
    .matches(/^[0-9]+$/, "Allow Only Numbers")
    .test(
      "is-greater-than-min",
      "Maximum value must be greater than Minimum value",
      function(value) {
        const { MinimumValue } = this.parent;
        return parseInt(value, 10) > parseInt(MinimumValue, 10);
      }
    ),
  DropText: Yup.string().required("Please Enter Text"),
  DropValue: Yup.string()
    .required("Please Enter value")
    .matches(/^[0-9]+$/, "Allow Only Numbers"),
  TrueText: Yup.string().required("Please Enter True Text"),
  TrueValues: Yup.string()
    .required("Please Enter True value")
    .oneOf(["0", "1"], "Allowed values are 0 or 1"),
   
  FalseText: Yup.string().required("Please Enter False Text"),
  FalseValues: Yup.string()
    .required("Please Enter False value")
    .oneOf(["0", "1"], "Allowed values are 0 or 1")
    .test(
      "is-valid-false-value",
      "FalseValue must be '0' if TrueValue is '1'",
      function (value) {
        const { TrueValues } = this.parent;
        if (value === "0" && TrueValues !== "1") {
          return false;
        }
        if (value === "1" && TrueValues === "1") {
          return false;
        }
        return true;
      }
    ),
  Ccno: Yup.string()
    .required("Please Enter Ccno")
    .matches(/^[a-zA-Z0-9_\-/]+$/, "Allow Only Alphanumeric with (-_/)"),
});

export default TagSelectionValidationSchema;
