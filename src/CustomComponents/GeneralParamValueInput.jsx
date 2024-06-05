import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import ParamValueInput from './ParamValueInput';
import { useDispatch } from 'react-redux';
import { AddRecipeManagerRowData } from '../Features/RecipeSlice';

const GeneralParamValueInput = ({ apiResponse, isReadOnly, formik }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (apiResponse) {
      dispatch(AddRecipeManagerRowData(apiResponse));
    }
  }, [apiResponse, dispatch]);

  console.log(JSON.stringify(apiResponse), "apiResponse");

  return (
    <Box className="ScrollContainer1">
      {apiResponse?.Groups?.map((group, groupIndex) => (
        <div key={groupIndex}>
          <h5 style={{ color: "#70d8bd" }}>{group.GroupName}</h5>
          {group.Tags.map((tag, tagIndex) => (
            <ParamValueInput
              BgColor="#70d8bd"
              key={tagIndex}
              data={tag}
              isReadOnly={isReadOnly}
              formik={formik}
            />
          ))}
        </div>
      ))}
    </Box>
  );
};

export default GeneralParamValueInput;
