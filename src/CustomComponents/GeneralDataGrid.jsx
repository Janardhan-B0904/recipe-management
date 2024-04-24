import React from 'react';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const GeneralDataGrid = ({ apiResponse }) => {
  return (
    <Box className="ScrollContainer2">
      {Object.entries(apiResponse).map(([group, data]) => (
        <div key={group}>
          <h5 style={{ color: "#70d8bd" }}>{group}</h5>
          <div style={{ height: 300, width: "100%" }}>
            <DataGrid
              rows={data}
              columns={[
                { field: 'parameter', headerName: 'Parameter Name', flex: 1 },
                { field: 'value', headerName: 'Parameter Value', flex: 1 },
                { field: 'unit', headerName: 'Unit Of Measure', flex: 1 },
                { field: 'liveValue', headerName: 'Live Value', flex: 1 },
                { field: 'status', headerName: 'Write Status', flex: 1 },
              ]}
              pageSize={5}
              //checkboxSelection
            />
          </div>
        </div>
      ))}
    </Box>
  );
};

export default GeneralDataGrid;
