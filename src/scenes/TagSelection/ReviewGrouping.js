/*
* Author: Janardhan B
* Date: 19-06-2024
* Description: React component that renders dynamic groups and displays related tag data for each specific group. Utilizes Redux for state management to fetch grouping row data and group names.
*/


import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import DeatilView from "./DeatilView";

const ReviewGrouping = ({ groupedArrays, isReadOnly, formik }) => {
  const dispatch = useDispatch();
// Getting the data from Redux
  const GroupingRowData = useSelector((state) => state.RMS.GroupingRowData);
  const groupNames = useSelector((state) => state.RMS.GroupNames);
// the groupedArrays is props the related to the provided in parent component
  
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
