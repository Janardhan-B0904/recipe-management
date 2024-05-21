import React, { useCallback, useEffect, useState } from "react";
import DataGrid, {
  Column,
  RowDragging,
  Scrolling,
} from "devextreme-react/data-grid";
import ArrayStore from "devextreme/data/array_store";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../components/Header";
import { Button, Col, Form } from "react-bootstrap";
import { AddGroupRowData } from "../../Features/RecipeSlice";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import { Box } from "@mui/material";

const GroupRowDrag = ({ status, AddGroup }) => {
  const [selectedTagsData, setSelectedTagsData] = useState([]);
  const [groupData, setGroupData] = useState([]);
  const [draggedRows, setDraggedRows] = useState([]);
  const [editingGroupId, setEditingGroupId] = useState(null);
  const [groupNameShow, setGroupNameShow] = useState({});
  const [values, setValues] = useState({});

  const dispatch = useDispatch();
  console.log(draggedRows, "draggedRows");
  const selectedTagData = useSelector(
    (state) => state.RMS.RecipeTemplate.selectedTags
  );

  useEffect(() => {
    const PropertyData = selectedTagData.map((tag) => {
      return {
        ...tag,
        Status: 1,
      };
    });
    setSelectedTagsData(PropertyData);
  }, [selectedTagData]);

  useEffect(() => {
    // Use ArrayStore for local data
    const arrayStore = new ArrayStore({
      key: "TagId",
      data: selectedTagsData,
    });
  }, [selectedTagsData]);

  const handleRowUpdating = (e) => {
    const newData = [...selectedTagsData];
    const index = newData.findIndex((item) => item.TagId === e.key);
    if (index > -1) {
      newData[index] = { ...newData[index], ...e.newData };
      setSelectedTagsData(newData);
    }
  };

  const handleRowUpdated = (e) => {
    // Handle any post-update actions if needed
  };

  const handleRowRemoving = (e) => {
    // Handle row removing if needed
  };

  const onAdd = useCallback(
    (e) => {
      const draggedItem = e.itemData;
      const targetStatus = e.toData;

      // Log the drag time
      const dragTime = new Date().toISOString();
      console.log("Drag Time:", dragTime);

      // Log the particular table
      console.log(
        "Table:",
        targetStatus === 1 ? "Ungrouped" : `Group ${targetStatus - 1}`
      );

      // Update the Status property of the dropped items
      const updatedData = selectedTagsData.map((item) => {
        if (item.TagId === draggedItem.TagId) {
          return { ...item, Status: targetStatus };
        }
        return item;
      });

      setSelectedTagsData(updatedData);

      // Update state for the dragged items in the particular targeted table
      if (targetStatus !== 1) {
        // Ignore if dropped in the Ungrouped table
        const tableIndex = targetStatus - 2; // Adjust index since groupComponents starts from index 0
        const updatedGroupData = [...groupData];
        updatedGroupData[tableIndex] = updatedData;
        setGroupData(updatedGroupData);

        // Update state for the dragged row in the targeted table
        // Update state for the dragged row in the targeted table
        setDraggedRows((prevState) => [
          ...prevState,
          {
            targetStatus: targetStatus,
            draggedItem: draggedItem,
          },
        ]);
      }
    },
    [selectedTagsData, groupData]
  );
  useEffect(() => {
    dispatch(AddGroupRowData(draggedRows));
  }, [draggedRows]);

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
  const handleSave = (index) => {
    setGroupNameShow((prevState) => ({
      ...prevState,
      [index]: true,
    }));
  };

  const toggleEditMode = (groupId) => {
    setEditingGroupId((prevId) => (prevId === groupId ? null : groupId));
  };

  const groupComponents = [];

  for (let i = 1; i <= AddGroup; i++) {
    const subtitle = `Group ${i}`;
    const dynamicStatus = i + 1;
    const filterExpr = ["Status", "=", dynamicStatus];

    groupComponents.push(
      <React.Fragment key={i}>
        <Box marginTop="10%">
          {groupNameShow[i] ? (
            <Box display="flex" alignItems="center" marginTop="-10%" marginBottom="-3%">
              <Header subtitle={values[i]?.TemplateName == "" ?subtitle:values[i]?.TemplateName} />
              <ModeEditOutlineIcon
              style={{marginTop:"-3%" ,color:"#0d6efd"}}
                onClick={() =>
                  setGroupNameShow({ ...groupNameShow, [i]: false })
                }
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
              <Col sm="5" style={{ display:"flex", marginTop: "-1%" }}>
                <Form.Control
                  width="50%"
                  type="text"
                  name="TemplateName"
                  placeholder="Template Name"
                  autoComplete="off"
                  value={values[i]?.TemplateName || ""}
                  onChange={(e) => handleInputChange(e, i)}
                />
              <CloudDoneIcon style={{color:"green",margin:"2%"}}  onClick={() => handleSave(i)} />

              </Col>
            </Form.Group>
          )}
        </Box>
        <Box>
          <DataGrid
            dataSource={groupData[i - 1] || []} // Assuming groupData is an array of arrays containing data for each group
            height={150}
            showBorders={true}
            filterValue={filterExpr}
            onRowUpdating={handleRowUpdating}
            onRowUpdated={handleRowUpdated}
            onRowRemoving={handleRowRemoving}
          >
            <RowDragging
              data={dynamicStatus}
              group="tasksGroup"
              onAdd={onAdd}
            />
            <Scrolling mode="virtual" />
            <Column dataField="TagId" caption="Tag ID" dataType="number" />
            <Column
              dataField="TagName"
              caption="New Tag Name"
              dataType="string"
              allowEditing={true}
            />
            <Column
              dataField="TagAddress"
              caption="Tag Address"
              dataType="string"
            />
            <Column
              dataField="DataType"
              caption="Data Type"
              dataType="string"
            />
            <Column dataField="Status" dataType="number" visible={false} />
          </DataGrid>
        </Box>
      </React.Fragment>
    );
  }

  console.log(JSON.stringify(draggedRows), "draggedRows");
  return (
    <>
      {groupComponents}
      <Header subtitle="Ungrouped" />
      <DataGrid
        dataSource={selectedTagsData}
        height={150}
        showBorders={true}
        filterValue={["Status", "=", 1]}
        onRowUpdating={handleRowUpdating}
        onRowUpdated={handleRowUpdated}
        onRowRemoving={handleRowRemoving}
        // editing={{
        //   mode: "row",
        //   allowUpdating: true,
        //   allowAdding: false,
        //   allowDeleting: false,
        //   texts: {
        //     confirmDeleteMessage: "",
        //   },
        // }}
      >
        <RowDragging data={1} group="tasksGroup" onAdd={onAdd} />
        <Scrolling mode="virtual" />
        <Column dataField="TagId" caption="Tag ID" dataType="number" />
        <Column dataField="TagName" caption="Tag Name" dataType="string" />
        <Column
          dataField="TagAddress"
          caption="Tag Address"
          dataType="string"
        />
        <Column dataField="DataType" caption="Data Type" dataType="string" />
        <Column dataField="Status" dataType="number" visible={false} />
      </DataGrid>
    </>
  );
};

export default GroupRowDrag;
