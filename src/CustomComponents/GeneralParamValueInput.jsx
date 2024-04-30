import React from 'react';
import { Box } from '@mui/material';
import ParamValueInput from './ParamValueInput';

const GeneralParamValueInput= ({ apiResponse,isReadOnly }) => {

  return (
    <Box className="ScrollContainer1">
      {Object.entries(apiResponse).map(([group, data]) => ( 
        <div key={group}>
          <h5 style={{ color: "#70d8bd" }}>{group}</h5>
          {data.map((item, index) => (
            <ParamValueInput BgColor="#70d8bd" TagId={index} data={item} isReadOnly={isReadOnly}/>
          ))}
        </div>
      ))}
    </Box>
  );
};

export default GeneralParamValueInput;
