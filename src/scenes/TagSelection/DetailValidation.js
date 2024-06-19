/* 
* Author: Janardhan B
* Date: 19-06-2024
* Description :Validation Schema for the Detail view component
  

*/

import * as Yup from "yup";

export const DetailValidation = Yup.object().shape({
  TagName:Yup.string().required("Please Enter TagName"),
  TagAddress: Yup.string().required("Please Enter Tag Address"),
  Description: Yup.string().required("Description"),
  InputType:Yup.array().min(1, "Please select Sources").nullable(),
  Minimumvalue: Yup.string().required("Please Enter Minimum value").matches(/^[0-9]+$/, "Allow Only Numeric Characters"),
  Miximumvalue: Yup.string().required("Please Enter Miximum value").matches(/^[0-9]+$/, "Allow Only Numeric Characters"),
  Ccno: Yup.string()
    .required("Please Enter Ccno")
    .matches(/^[a-zA-Z0-9_-]+$/, "Allow Only Alphanumeric with (-_)"),
});
