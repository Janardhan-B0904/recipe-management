import React, { useCallback, useEffect, useState } from "react";
import DataGrid, {
  Column,
  RowDragging,
  Scrolling,
} from "devextreme-react/data-grid";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@mui/material";
import { Button, Col, Form } from "react-bootstrap";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import Header from "../../components/Header";
import { AddGroupName, AddGroupingRowData} from "../../Features/RecipeSlice";
import { object } from "yup";

const GroupRowDrag = ({ status }) => {
  const GroupingRowData = useSelector((state) => state.RMS.GroupingRowData);
  const AddGroup = useSelector((state) => state.RMS.AddGroupCount);
  const groupNames = useSelector((state) => state.RMS.GroupNames); // Read group names from Redux
  const [selectedTagsData, setSelectedTagsData] = useState([]);
  const [groupNameShow, setGroupNameShow] = useState(groupNames);
  const [values, setValues] = useState({});
  const dispatch = useDispatch();

  useEffect(() => {
    const tagsWithoutStatus = GroupingRowData.some(tag => tag.Status === undefined);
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
    const groupName = values[index]?.TemplateName || `Group ${index}`;
    dispatch(AddGroupName({ index, name: groupName }));
    setGroupNameShow((prevState) => ({
      ...prevState,
      [index]: true,
    }));
  };
  const handleEdit = (index) => {
  setGroupNameShow((prevState) => ({
    ...prevState,
    [index]: !prevState[index], // Toggle the state value
  }));
};

  const groupComponents = [];

  for (let i = 1; i <= AddGroup; i++) {
    const subtitle = `Group ${i}`;
    const dynamicStatus = i + 1;

    const filterExpr = ["Status", "=", dynamicStatus];

const GroupDragName = Object.keys(groupNames).length !=0 ?groupNames :groupNameShow;

    groupComponents.push(
      <React.Fragment key={i}>
        <Box marginTop="10%">
          {groupNameShow[i]  ? (
            <Box display="flex" alignItems="center" marginTop="-10%" marginBottom="-3%">
              <Header subtitle={groupNames[i] || values[i]?.TemplateName || subtitle} />
              <ModeEditOutlineIcon
                style={{ marginTop: "-3%", color: "#0d6efd" }}
                onClick={() => handleEdit(i)}

              />
            </Box>
          ) : (
            <Form.Group
              className="mb-2"
              style={{ display: "flex", marginTop: "-6%", marginLeft: "22%" }}
            >
              <Form.Label className="lblHdrclass required">Group Name</Form.Label>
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
                <CloudDoneIcon style={{ color: "green", margin: "2%" }} onClick={() => handleSave(i)} />
              </Col>
            </Form.Group>
          )}
        </Box>
        <DataGrid
          dataSource={selectedTagsData}
          height={150}
          showBorders={true}
          filterValue={filterExpr}
        >
          <RowDragging data={dynamicStatus} group="tasksGroup" onAdd={onAdd} />
          <Scrolling mode="virtual" />
          <Column dataField="TagId" caption="Tag ID" dataType="number" />
          <Column dataField="TagName" caption="Tag Name" dataType="string" />
          <Column dataField="TagAddress" caption="Tag Address" dataType="string" />
          <Column dataField="DataType" caption="Data Type" dataType="string" />
          <Column dataField="Status" dataType="number" visible={false} />
        </DataGrid>
      </React.Fragment>
    );
  }

  return (
    <>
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
        <Column dataField="TagId" caption="Tag ID" dataType="number" />
        <Column dataField="TagName" caption="Tag Name" dataType="string" />
        <Column dataField="TagAddress" caption="Tag Address" dataType="string" />
        <Column dataField="DataType" caption="Data Type" dataType="string" />
        <Column dataField="Status" dataType="number" visible={false} />
      </DataGrid>
    </>
  );
};

export default GroupRowDrag;
