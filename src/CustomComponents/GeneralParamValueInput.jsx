import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import ParamValueInput from './ParamValueInput';
import { useDispatch } from 'react-redux';
import { AddRecipeManagerRowData, UpdateDynamicerrors } from '../Features/RecipeSlice';

// The GeneralParamValueInput component is a functional component that receives apiResponse, isReadOnly, and formik as props
const GeneralParamValueInput = ({ apiResponse, isReadOnly, formik }) => {
  const dispatch = useDispatch();

  // useEffect hook to dispatch an action to add recipe manager row data when apiResponse changes
  useEffect(() => {
    if (apiResponse) {
      dispatch(AddRecipeManagerRowData(apiResponse));
    }
  }, [apiResponse, dispatch]);

  // Function to convert the apiResponse prop to the required format
  const transformApiResponse = (apiResponse) => {
    if (!apiResponse || typeof apiResponse !== 'object') {
      console.error('Invalid apiResponse:', apiResponse);
      return [];
    }

    // Convert apiResponse object to an array of objects with GroupName and Tags properties
    return Object.keys(apiResponse).map((groupKey) => {
      return {
        GroupName: groupKey,
        Tags: apiResponse[groupKey]
      };
    });
  };

  // Call the data format function to convert the data to an array of objects
  const transformedResponse = transformApiResponse(apiResponse);

  console.log(JSON.stringify(transformedResponse), "transformedResponse");

  // Check if all group tags have the ParamValue property
  const ParamValueCheck = transformedResponse?.every(group => {
    // Check if every tag in this group has the ParamValue property
    return group?.Tags?.every(tag => 'ParamValue' in tag);
  });

  // Dispatch the action to update the state in redux when data is converted
  useEffect(() => {
    dispatch(UpdateDynamicerrors(ParamValueCheck));
  }, [ParamValueCheck, apiResponse, transformedResponse]);

  return (
    <Box className="ScrollContainer1">
      {/* Iterate over the transformed response to render groups and their tags */}
      {transformedResponse?.map((group, groupIndex) => (
        <div key={groupIndex}>
          <h5 style={{ color: "#70d8bd" }}>{group.GroupName}</h5>
          {/* Iterate over the tags in each group to render ParamValueInput components */}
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
