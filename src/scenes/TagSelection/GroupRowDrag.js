/*
 * Author: Janardhan B
 * Date: 19-06-2024
 * Description: Component for managing grouped rows with drag-and-drop functionality. 
 *              Enables users to organize and categorize data rows into multiple groups,
 *              with the ability to add, edit, and delete group names dynamically.
 */

import React, { useCallback, useEffect, useState } from "react";
import DataGrid, { Column, RowDragging, Scrolling } from "devextreme-react/data-grid";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@mui/material";
import { Button, ButtonToolbar, Col, Form } from "react-bootstrap";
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
import swal from "sweetalert";

// Component for managing grouped rows with drag-and-drop functionality
const GroupRowDrag = ({ handleNext, handleBack }) => {
  // Select Redux state variables
  const GroupingRowData = useSelector((state) => state.RMS.GroupingRowData);
  const AddGroup = useSelector((state) => state.RMS.AddGroupCount);
  const groupNames = useSelector((state) => state.RMS.GroupNames);
  
  // Local state variables
  const [groupNameShow, setGroupNameShow] = useState(groupNames);
  const [selectedTagsData, setSelectedTagsData] = useState([]);
  const [values, setValues] = useState({});
  const [activeGroups, setActiveGroups] = useState([]);

  const dispatch = useDispatch();

  // Effect to initialize selected tags data based on GroupingRowData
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

  // Effect to set active groups based on AddGroup count
  useEffect(() => {
    if (AddGroup !== 0) {
      setActiveGroups(Array.from({ length: AddGroup }, (_, i) => i + 1));
    }
  }, [AddGroup]);

  // Callback function for handling drag-and-drop operations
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

  // Function to handle input changes in group names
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

  // Function to handle saving group names
  const handleSave = (index) => {
    const groupName = values[index]?.TemplateName || "";
    if (!groupName.trim()) {
      swal({
        title: "Warning!",
        text: `Group name cannot be empty.`,
        icon: "warning",
        timer: 1000,
        buttons: false,
      });
      return;
    }
  
    dispatch(AddGroupName({ index, name: groupName }));
    setGroupNameShow((prevState) => ({
      ...prevState,
      [index]: true,
    }));
  };

  // Function to handle toggling group name edit mode
  const handleEdit = (index) => {
    setGroupNameShow((prevState) => ({
      ...prevState,
      [index]: !prevState[index], // Toggle the state value
    }));
  };

  // Function to handle deleting a group
  const handleDelete = (index) => {
    const updatedData = selectedTagsData.map((tag) => {
      if (tag.Status === index + 1) {
        return { ...tag, Status: 1 };
      }
      return tag;
    });

    dispatch(AddGroupingRowData(updatedData));
    dispatch(DeleteProperty({ id: index }));

    setActiveGroups((prevGroups) => prevGroups.filter((groupIndex) => groupIndex !== index));

    setSelectedTagsData(updatedData);
  };

  // Rendering group components based on active groups
  const groupComponents = activeGroups.map((index) => {
    const dynamicStatus = index + 1;
    const filterExpr = ["Status", "=", dynamicStatus];

    return (
      <React.Fragment key={index}>
        <Box marginTop="10%">
          {groupNameShow[index] ? (
            <Box
              display="flex"
              alignItems="center"
              marginTop="-10%"
              marginBottom="-3%"
            >
              <Header
                subtitle={groupNames[index] || values[index]?.TemplateName }
              />
              <ModeEditOutlineIcon
                style={{ marginTop: "-3%", color: "#0d6efd" }}
                onClick={() => handleEdit(index)}
              />
              <DeleteForeverIcon
                style={{ marginTop: "-3%", color: "Red" }}
                onClick={() => handleDelete(index)}
              />
            </Box>
          ) : (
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
                  value={values[index]?.TemplateName || ""}
                  onChange={(e) => handleInputChange(e, index)}
                />
                <CloudDoneIcon
                  style={{ color: "green", margin: "2%" }}
                  onClick={() => handleSave(index)}
                />
              </Col>
            </Form.Group>
          )}
        </Box>
        <DataGrid
          key={index}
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
          <Column dataField="TagName" caption="Tag Name" dataType="string"  width={350}/>
          <Column dataField="TagAddress" caption="Tag Address" dataType="string"  width={500}/>
          <Column dataField="DataType" caption="Data Type" dataType="string" />
          <Column dataField="Status" dataType="number" visible={false} />
        </DataGrid>
      </React.Fragment>
    );
  });

  // Function to handle next button click
  const handleNextClick = () => {
    dispatch(AddAddGroupCount(activeGroups.length));
    handleNext();
  };

  // Function to handle back button click
  const handleBackClick = () => {
    dispatch(AddAddGroupCount(activeGroups.length));
    handleBack();
  };

  // Render the main component
  return (
    <>
      <Button
        variant="success"
        onClick={() => {
          setActiveGroups((prevGroups) => [...prevGroups, prevGroups.length + 1]);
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
      <Box
        className="ScrollContainer3"
        border="1px dotted"
        padding="10px"
        marginTop="0px"
      >
        {groupComponents}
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
          <Column dataField="TagName" caption="Tag Name" dataType="string" width={350} />
          <Column dataField="TagAddress" caption="Tag Address" dataType="string" width={500}/>
          <Column dataField="DataType" caption="Data Type" dataType="string" />
          <Column dataField="Status" dataType="number" visible={false} />
        </DataGrid>
      </Box>
      <ButtonToolbar
        style={{
          marginLeft: "-8px",
          justifyContent: "flex-end",
        }}
      >
        <Button
          color="secondary"
          variant="contained"
          style={{
            backgroundColor: "Red",
            margin: "10px",
          }}
          onClick={handleBackClick}
        >
          Back
        </Button>
        <Button
          style={{ margin: "10px" }}
          onClick={handleNextClick}
        >
          Next
        </Button>
      </ButtonToolbar>
    </>
  );
};

export default GroupRowDrag;
