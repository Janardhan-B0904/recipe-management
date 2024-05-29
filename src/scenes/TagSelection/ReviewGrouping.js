import React from "react";
import { Box, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ParamValueInput from "../../CustomComponents/ParamValueInput";
import { AddRecipeManagerRowData } from "../../Features/RecipeSlice";

const ReviewGrouping = ({ apiResponse, isReadOnly, formik }) => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(AddRecipeManagerRowData(apiResponse));
  }, [apiResponse]);

  return (
    <Box >
      {Object.entries(apiResponse).map(([group, data]) => (
        <Box key={group}  border="1px dotted"
        
        >
          <Accordion>
            <AccordionSummary
              expandIcon={<ArrowDropDownIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <h5 style={{ color: "#70d8bd" }}>{group}</h5>
            </AccordionSummary>
            <AccordionDetails>
              {data.map((item, index) => (
                <ParamValueInput
                  BgColor="#70d8bd"
                  key={index}
                  data={item}
                  isReadOnly={isReadOnly}
                  formik={formik}
                />
              ))}
            </AccordionDetails>
          </Accordion>
        </Box>
      ))}
    </Box>
  );
};

export default ReviewGrouping;
