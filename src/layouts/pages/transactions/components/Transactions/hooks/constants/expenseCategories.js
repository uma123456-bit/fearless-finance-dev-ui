import PropTypes from "prop-types";
import React from "react";

const AgGridSelect = (props) => {
  return (
    props.value != null && (
      <div style={{ overflow: "hidden", textOverflow: "ellipsis", width: "100%" }}>
        <span
          style={{
            borderLeft: "10px solid " + props.value,
            paddingRight: "5px",
          }}
        ></span>
        {props.value}
      </div>
    )
  );
};

AgGridSelect.propTypes = {
  value: PropTypes.string,
};

export { AgGridSelect };

// import { MenuItem, Select } from "@mui/material";
// import PropTypes from "prop-types";
// import React from "react";

// const AgGridSelect = (props) => {
//   return (
//     props.value != null && (
//       <Select style={{ overflow: "hidden", textOverflow: "ellipsis", width: "100%" }}>
//         <MenuItem value={props.value}> {props.value}</MenuItem>
//       </Select>
//     )
//   );
// };

// AgGridSelect.propTypes = {
//   value: PropTypes.string,
// };

// export { AgGridSelect };
