import React from 'react';
import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

const GeneralDataGrid = ({ apiResponse }) => {
  const { ObjectResult } = apiResponse;
  const groupsArray = ObjectResult.Groups.map(group => ({
    GroupName: group.GroupName,
    Tags: group.Tags
  }));

  return (
    <Box className="ScrollContainer2">
      {console.log(groupsArray,"Grps mock")}
      {groupsArray.map((group, groupIndex) => (
        <div key={groupIndex}>
          <h5 style={{ color: "#70d8bd" }}>{group.GroupName}</h5>
          <div style={{ height: 300, width: "100%" }}>
            <DataGrid
              rows={group.Tags.map((tag, tagIndex) => ({
                id: tagIndex,
                parameter: tag.TagName,
                value: tag.ParamValue,
                liveValue: tag.LiveValue,
                status: tag.Status,
              }))}
              columns={[
                { field: 'parameter', headerName: 'Parameter Name', flex: 1 },
                { field: 'value', headerName: 'Parameter Value', flex: 1 },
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
