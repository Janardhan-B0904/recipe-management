import React from 'react';
import { Box } from '@mui/material';
import ParamValueInput from './ParamValueInput';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { AddRecipeManagerRowData } from '../Features/RecipeSlice';

const GeneralParamValueInput= ({ apiResponse,isReadOnly,formik }) => {
const dispatch = useDispatch();
useEffect(()=>{
  dispatch(AddRecipeManagerRowData(apiResponse))
},[apiResponse])

  return (
    <Box className="ScrollContainer1">
      {Object.entries(apiResponse).map(([group, data]) => ( 
        <div key={group}>
          <h5 style={{ color: "#70d8bd" }}>{group}</h5>
          {data.map((item, index) => (
            
            <ParamValueInput BgColor="#70d8bd" key={index} data={item} isReadOnly={isReadOnly} formik={formik} />
          ))}
        </div>
      ))}
    </Box>
  );
};

export default GeneralParamValueInput;
