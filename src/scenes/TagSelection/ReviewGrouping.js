import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ParamValueInput from "../../CustomComponents/ParamValueInput";
import { AddRecipeManagerRowData } from "../../Features/RecipeSlice";
import DeatilView from "./DeatilView";

const ReviewGrouping = ({ groupedArrays, isReadOnly, formik }) => {
  const dispatch = useDispatch();
 
console.log(groupedArrays);
  return (
    <Box>
      {groupedArrays.map((data, index) => (
        <Box key={index} border="1px dotted">
          <Accordion>
            <AccordionSummary
              expandIcon={<ArrowDropDownIcon />}
              aria-controls={`panel-${index}-content`}
              id={`panel-${index}-header`}
            >
              <h5 style={{ color: "#70d8bd" }}>{data.groupName}</h5>
            </AccordionSummary>
            <AccordionDetails>
              {data.rows.map((Row, rowIndex) => (
                <DeatilView
                  key={rowIndex}
                  BgColor="#70d8bd"
                  TagId={Row.TagId}
                  data={Row}
                  field={Row.fields}
                  Review={true}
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



