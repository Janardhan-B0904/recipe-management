import React from 'react';
import { Box } from '@mui/material';
import ParamValueInput from './ParamValueInput';

const GeneralParamValueInput= ({ apiResponse }) => {

  return (
    <Box className="ScrollContainer2">
      {Object.entries(apiResponse).map(([group, data]) => ( 
        <div key={group}>
          <h5 style={{ color: "#70d8bd" }}>{group}</h5>
          {data.map((item, index) => (
            <ParamValueInput BgColor="#70d8bd" TagId={index} data={item}/>
          ))}
        </div>
      ))}
    </Box>
  );
};

export default GeneralParamValueInput;
