import React, { useCallback, useEffect, useState } from "react";
import DataGrid, {
  Column,
  RowDragging,
  Scrolling,
} from "devextreme-react/data-grid";
import ArrayStore from "devextreme/data/array_store"; // Import ArrayStore
import { useSelector } from "react-redux";

const GroupDetailView = ({ status }) => {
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

  const [filterExpr] = useState(["Status", "=", status]);

  // Use ArrayStore for local data
  const arrayStore = new ArrayStore({
    key: "TagId", // Specify the unique identifier for each item
    data: selectedTagsData,
  });

  const onAdd = useCallback(
    (e) => {
      const draggedItem = e.itemData; // Get the dragged item
      const targetStatus = e.toData; // Get the target status

      // Update the status of the dragged item
      const updatedData = selectedTagsData.map((item) => {
        if (item.TagId === draggedItem.TagId) {
          return { ...item, Status: targetStatus };
        }
        return item;
      });

      setSelectedTagsData(updatedData); // Update local data state
    },
    [selectedTagsData]
  );

  return (
    <DataGrid
      dataSource={arrayStore} // Use the ArrayStore instance
      height={150}
      showBorders={true}
      filterValue={filterExpr}
    >
      <RowDragging data={status} group="tasksGroup" onAdd={onAdd}  />
      <Scrolling mode="virtual" />
      <Column dataField="TagId" caption="Tag ID" dataType="number" />
      <Column dataField="TagName" caption="Tag Name" dataType="string" />
      <Column dataField="TagAddress" caption="Tag Address" dataType="string" />
      <Column dataField="DataType" caption="Data Type" dataType="string" />
      <Column dataField="Status" dataType="number" visible={false} />
    </DataGrid>
  );
};

export default GroupDetailView;
