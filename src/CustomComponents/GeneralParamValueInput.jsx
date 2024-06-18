import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import ParamValueInput from './ParamValueInput';
import { useDispatch } from 'react-redux';
import { AddRecipeManagerRowData, UpdateDynamicerrors } from '../Features/RecipeSlice';

const GeneralParamValueInput = ({ apiResponse, isReadOnly, formik }) => {
  const dispatch = useDispatch();
  console.log(JSON.stringify(apiResponse),"apiResponse1235");

  useEffect(() => {
    if (apiResponse) {
      dispatch(AddRecipeManagerRowData(apiResponse));
    }
  }, [apiResponse, dispatch]);

  const transformApiResponse = (apiResponse) => {
    if (!apiResponse || typeof apiResponse !== 'object') {
      console.error('Invalid apiResponse:', apiResponse);
      return [];
    }
    
    return Object.keys(apiResponse).map((groupKey) => {
      return {
        GroupName: groupKey,
        Tags: apiResponse[groupKey]
      };
    });
  };
  
  const transformedResponse = transformApiResponse(apiResponse);
  

  console.log(JSON.stringify(transformedResponse), "transformedResponse");

  const ParamValueCheck = transformedResponse?.every(group => {
  // Check if every tag in this group has the ParamValue property
  return group?.Tags?.every(tag => 'ParamValue' in tag);
});

console.log(ParamValueCheck,"transformedResponse")
useEffect(()=>{
  dispatch(UpdateDynamicerrors(ParamValueCheck))
},[ParamValueCheck,apiResponse,transformedResponse])

  return (
    <Box className="ScrollContainer1">
      {transformedResponse?.map((group, groupIndex) => (
        <div key={groupIndex}>
          <h5 style={{ color: "#70d8bd" }}>{group.GroupName}</h5>
          {group?.Tags?.map((tag, tagIndex) => (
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
