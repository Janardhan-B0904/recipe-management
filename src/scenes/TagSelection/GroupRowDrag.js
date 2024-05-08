import React, { useCallback, useEffect, useState } from "react";
import DataGrid, {
  Column,
  RowDragging,
  Scrolling,
} from "devextreme-react/data-grid";
import ArrayStore from "devextreme/data/array_store";
import { useSelector } from "react-redux";
import Header from "../../components/Header";
import { Button } from "react-bootstrap";

const GroupRowDrag = ({ status, AddGroup }) => {
  const [selectedTagsData, setSelectedTagsData] = useState([]);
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
      // Logic to handle the drop action
      // You can update the Status property of the dropped item here
      // For example:
      const draggedItem = e.itemData;
      const targetStatus = e.toData;

      const updatedData = selectedTagsData.map((item) => {
        if (item.TagId === draggedItem.TagId) {
          return { ...item, Status: targetStatus };
        }
        return item;
      });

      setSelectedTagsData(updatedData);
    },
    [selectedTagsData]
  );

  const groupComponents = [];

  for (let i = 1; i <= AddGroup; i++) {
    const subtitle = `Group ${i}`;
    const dynamicStatus = i + 1;
  
    const filterExpr = ["Status", "=", dynamicStatus];
  
    groupComponents.push(
      <React.Fragment key={i}>
        <Header subtitle={subtitle} />
        <DataGrid
          dataSource={selectedTagsData}
          height={150}
          showBorders={true}
          filterValue={filterExpr}
          onRowUpdating={handleRowUpdating}
          onRowUpdated={handleRowUpdated}
          onRowRemoving={handleRowRemoving}
          editing={{
            mode: "row",
            allowUpdating: true,
            allowAdding: false,
            allowDeleting: false,
            texts: {
              confirmDeleteMessage: "",
            },
          }}
        >
          <RowDragging data={dynamicStatus} group="tasksGroup" onAdd={onAdd} />
          <Scrolling mode="virtual" />
          <Column dataField="TagId" caption="Tag ID" dataType="number" />
          <Column dataField="TagName" caption="New Tag Name" dataType="string" allowEditing={true} />
          <Column
            dataField="TagAddress"
            caption="Tag Address"
            dataType="string"
          />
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
        onRowUpdating={handleRowUpdating}
        onRowUpdated={handleRowUpdated}
        onRowRemoving={handleRowRemoving}
        editing={{
          mode: "row",
          allowUpdating: true,
          allowAdding: false,
          allowDeleting: false,
          texts: {
            confirmDeleteMessage: "",
          },
        }}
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
