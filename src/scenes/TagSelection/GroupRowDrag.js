
/* 
  author :Janardhan B, 
  description :Dragg and Drop the  row data between the multiple tables
  Time Stamp:19/6/2024

*/import React, { useCallback, useEffect, useState } from "react";
import DataGrid, {
  Column,
  RowDragging,
  Scrolling,
} from "devextreme-react/data-grid";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@mui/material";
import { Button, Col, Form } from "react-bootstrap";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import Header from "../../components/Header";
import {
  AddAddGroupCount,
  AddGroupName,
  AddGroupingRowData,
  DeleteProperty,
} from "../../Features/RecipeSlice";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

const GroupRowDrag = ({ status }) => {
  // Redux state selectors
  const GroupingRowData = useSelector((state) => state.RMS.GroupingRowData);
  const AddGroup = useSelector((state) => state.RMS.AddGroupCount);
  const groupNames = useSelector((state) => state.RMS.GroupNames); // Read group names from Redux

  // Local component state
  const [selectedTagsData, setSelectedTagsData] = useState([]);
  const [groupNameShow, setGroupNameShow] = useState(groupNames);
  const [values, setValues] = useState({});
  const [AddGroupcount, setAddGroupcount] = useState(AddGroup);
  const dispatch = useDispatch();

  // Effect to initialize selectedTagsData and add 'Status' property if missing
  useEffect(() => {
    const tagsWithoutStatus = GroupingRowData.some(
      (tag) => tag.Status === undefined
    );
    if (tagsWithoutStatus) {
      const PropertyData = GroupingRowData.map((tag) => {
        if (tag.Status === undefined) {
          return { ...tag, Status: 1 };
        }
        return tag;
      });
      setSelectedTagsData(PropertyData);
    } else {
      setSelectedTagsData(GroupingRowData);
    }
  }, [GroupingRowData]);

  // Callback function to handle row dragging event
  const onAdd = useCallback(
    (e) => {
      const draggedItem = e.itemData;
      const targetStatus = e.toData;

      const updatedData = selectedTagsData.map((item) => {
        if (item.TagId === draggedItem.TagId) {
          return { ...item, Status: targetStatus };
        }
        return item;
      });

      setSelectedTagsData(updatedData);
      dispatch(AddGroupingRowData(updatedData));
    },
    [selectedTagsData, dispatch]
  );

  // Function to handle input change for group names
  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({
      ...prevValues,
      [index]: {
        ...prevValues[index],
        [name]: value,
      },
    }));
  };

  // Function to save group name
  const handleSave = (index) => {
    const groupName = values[index]?.TemplateName || `Group ${index}`;
    dispatch(AddGroupName({ index, name: groupName }));
    setGroupNameShow((prevState) => ({
      ...prevState,
      [index]: true,
    }));
  };

  // Function to toggle edit mode for group name
  const handleEdit = (index) => {
    setGroupNameShow((prevState) => ({
      ...prevState,
      [index]: !prevState[index], // Toggle the state value
    }));
  };

  // Function to delete a group
  const handleDelete = (index) => {
    // Update the Status property in selectedTagsData
    const updatedData = selectedTagsData.map((tag) => {
      if (tag.Status === index + 1) {
        return { ...tag, Status: 1 };
      }
      return tag;
    });

    // Dispatch actions to update the Redux state
    dispatch(AddGroupingRowData(updatedData));
    dispatch(DeleteProperty({ id: index }));

    // Update local state
    setSelectedTagsData(updatedData);
    setGroupNameShow((prevState) => {
      const newGroupNameShow = { ...prevState };
      delete newGroupNameShow[index]; // Properly delete the group name from the state
      return newGroupNameShow;
    });
  };

  // Function to delete a table
  const deletetable = (index) => {
    dispatch(AddAddGroupCount(AddGroup - 1));
    setAddGroupcount(AddGroupcount - 1);
  };

  // Array to hold group components JSX
  const groupComponents = [];

  // Dynamically generating the group components based on AddGroupcount
  for (let i = 1; i <= AddGroupcount; i++) {
    const subtitle = `Group ${i}`;
    const dynamicStatus = i + 1;
    const filterExpr = ["Status", "=", dynamicStatus];

    groupComponents.push(
      <React.Fragment key={i}>
        <Box marginTop="10%">
          {groupNameShow[i] ? (
            // Render group name and controls when not in edit mode
            <Box
              display="flex"
              alignItems="center"
              marginTop="-10%"
              marginBottom="-3%"
            >
              <Header
                subtitle={groupNames[i] || values[i]?.TemplateName || subtitle}
              />
              <ModeEditOutlineIcon
                style={{ marginTop: "-3%", color: "#0d6efd" }}
                onClick={() => handleEdit(i)}
              />
              <DeleteForeverIcon
                style={{ marginTop: "-3%", color: "Red" }}
                onClick={() => handleDelete(i)}
              />
            </Box>
          ) : (
            // Render input field for group name in edit mode
            <Form.Group
              className="mb-2"
              style={{ display: "flex", marginTop: "-6%", marginLeft: "22%" }}
            >
              <Form.Label className="lblHdrclass required">
                Group Name
              </Form.Label>
              <Col sm="5" style={{ display: "flex", marginTop: "-1%" }}>
                <Form.Control
                  width="50%"
                  type="text"
                  name="TemplateName"
                  placeholder="Group Name"
                  autoComplete="off"
                  value={values[i]?.TemplateName || ""}
                  onChange={(e) => handleInputChange(e, i)}
                />
                <CloudDoneIcon
                  style={{ color: "green", margin: "2%" }}
                  onClick={() => handleSave(i)}
                />
                <DeleteForeverIcon
                  style={{ marginTop: "1%", color: "Red" }}
                  onClick={() => deletetable(i)}
                />
              </Col>
            </Form.Group>
          )}
        </Box>
        {/* DataGrid for each group */}
        <DataGrid
          dataSource={selectedTagsData}
          height={150}
          showBorders={true}
          filterValue={filterExpr}
        >
          <RowDragging data={dynamicStatus} group="tasksGroup" onAdd={onAdd} />
          <Scrolling mode="virtual" />
          <Column
            caption="S.No"
            width={70}
            cellRender={({ rowIndex }) => <span>{rowIndex + 1}</span>}
          />
          <Column dataField="TagName" caption="Tag Name" dataType="string" width={250} />
          <Column
            dataField="TagAddress"
            caption="Tag Address"
            dataType="string"
            width={500}
          />
          <Column dataField="DataType" caption="Data Type" dataType="string" />
          <Column dataField="Status" dataType="number" visible={false} />
        </DataGrid>
      </React.Fragment>
    );
  }

  return (
    <>
      {/* Button to add a new group */}
      <Button
        variant="success"
        onClick={() => {
          setAddGroupcount(AddGroupcount + 1);
          dispatch(AddAddGroupCount(AddGroupcount)); // Dispatch action to update Redux state
        }}
        style={{
          width: "100px",
          height: "35px",
          alignItems: "center",
          marginLeft: "90%",
          marginTop: "-5%",
        }}
      >
        Add group
      </Button>
      {/* Container for all groups and ungrouped tags */}
      <Box
        className="ScrollContainer3"
        border="1px dotted"
        padding="10px"
        marginTop="0px"
      >
        {groupComponents}
        {/* DataGrid for ungrouped tags */}
        <Header subtitle="Ungrouped" />
        <DataGrid
          dataSource={selectedTagsData}
          height={150}
          showBorders={true}
          filterValue={["Status", "=", 1]}
        >
          <RowDragging data={1} group="tasksGroup" onAdd={onAdd} />
          <Scrolling mode="virtual" />
          <Column
            caption="S.No"
            width={70}
            cellRender={({ rowIndex }) => <span>{rowIndex + 1}</span>}
          />
          <Column dataField="TagName" caption="Tag Name" dataType="string" width={250}/>
          <Column
            dataField="TagAddress"
            caption="Tag Address"
            dataType="string"
            width={500}
          />
          <Column dataField="DataType" caption="Data Type" dataType="string" />
          <Column dataField="Status" dataType="number" visible={false} />
        </DataGrid>
      </Box>
    </>
  );
};

export default GroupRowDrag;
