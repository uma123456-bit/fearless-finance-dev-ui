import React from "react";
import { MdDelete } from "react-icons/md";

export default function ScenarioHeader(props) {
  const { displayName, column, deleteScenario } = props;

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      width: "100%"
    }}>
      <span>{displayName}</span>

      <MdDelete
        size={18}
        style={{ cursor: "pointer", color: "red" }}
        onClick={() => deleteScenario(column.getColId())}
      />
    </div>
  );
}
