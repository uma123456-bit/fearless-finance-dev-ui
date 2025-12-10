import React, { useState, useEffect } from "react";

// @mui material components
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import Switch from "@mui/material/Switch";
// Material Dashboard 2 PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";
import MDButton from "components/MDButton";
// Setting pages components
import TableCell from "layouts/pages/account/settings/components/TableCell";
import FormField from "../../FormField";
import { useSharedDataContext } from "layouts/applications/kanban/providers/SharedDataProvider";

const defaultRows = [
  { label: "Available Cash", amount: "", enabled: true },
  { label: "Annual Need seed funds", amount: "", enabled: true },
  { label: "Emergency funds", amount: "", enabled: true },
];

function CashUseTable() {
  const [rows, setRows] = useState(defaultRows);
 const { sharedData, setSharedData, updateNote } = useSharedDataContext();
  // ---------------------------------------
  // ✅ Load Saved Data (sharedData → rows)
  // ---------------------------------------
  useEffect(() => {
    // Load from shared data first
    if (sharedData.cashUseRows) {
      setRows(sharedData.cashUseRows);
      return;
    }

    // Fallback: load from localStorage
    const saved = localStorage.getItem("cashUseRows");
    if (saved) setRows(JSON.parse(saved));
  }, []);

  // ---------------------------------------
  // ✅ Auto-Save to SharedDataContext
  // ---------------------------------------
  useEffect(() => {
    setSharedData((prev) => ({
      ...prev,
     cashUseRows: rows
    }));

    // Also keep localStorage as backup
    localStorage.setItem("cashUseRows", JSON.stringify(rows));
  }, [rows, setSharedData]);

  const handleAddRow = () => {
    setRows([...rows, { label: "", amount: "", enabled: true }]);
  };

  const handleInputChange = (index, field, value) => {
    const updatedRows = rows.map((row, i) =>
      i === index ? { ...row, [field]: value } : row
    );
    setRows(updatedRows);
  };

  const handleSwitchChange = (index) => {
    const updatedRows = rows.map((row, i) =>
      i === index ? { ...row, enabled: !row.enabled } : row
    );
    setRows(updatedRows);
  };

  const handleRemoveRow = (index) => {
    if (index >= defaultRows.length) {
      setRows(rows.filter((_, i) => i !== index));
    }
  };

  // ------------------------------
  // ✅ CALCULATE TOTALS
  // ------------------------------
  const totalAmount = rows.reduce((sum, row) => {
    if (!row.enabled) return sum; // ignore disabled rows
    const num = Number(String(row.amount).replace(/[^0-9.-]+/g, ""));
    return sum + (isNaN(num) ? 0 : num);
  }, 0);

  const totalFormatted = totalAmount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <MDBox sx={{ overflow: "hidden" }}>
      <MDBox
        lineHeight={0}
        mb={2}
        sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}
      >
        <MDBox>
          <MDTypography variant="h5">Cash Use</MDTypography>
          <MDTypography variant="button" color="text">
            Let us know how much you have at your disposal
          </MDTypography>
        </MDBox>

        <MDButton onClick={handleAddRow} color="dark" style={{ backgroundColor: "#454545" }}>
          <Icon sx={{ fontWeight: "bold" }}>add</Icon>
          &nbsp;&nbsp;Add Cash Use
        </MDButton>
      </MDBox>

      <MDBox pb={3}>
        <MDBox minWidth="auto" sx={{ overflow: "scroll" }}>
          <Table sx={{ minWidth: "36rem" }}>
            <MDBox component="thead">
              <TableRow>
                <TableCell width="70%" padding={[1.5, 3, 1.5, 0.5]}>
                  Cash Use
                </TableCell>
                <TableCell align="center" padding={[1.5, 6, 1.5, 6]}>
                  Amount
                </TableCell>
                <TableCell align="center" padding={[1.5, 6, 1.5, 6]}>
                  +/-
                </TableCell>
                <TableCell align="center" padding={[1.5, 6, 1.5, 6]}>
                  Remove
                </TableCell>
              </TableRow>
            </MDBox>

            <TableBody>
              {rows.map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell padding={[1, 1, 1, 0.5]}>
                    {idx < defaultRows.length ? (
                      <MDTypography variant="button" color="text">
                        {row.label}
                      </MDTypography>
                    ) : (
                      <FormField
                        type="text"
                        placeholder="Label"
                        value={row.label}
                        onChange={(e) => handleInputChange(idx, "label", e.target.value)}
                      />
                    )}
                  </TableCell>

                  <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                    <FormField
                      type="text"
                      placeholder="30000"
                      value={row.amount}
                      onChange={(e) => handleInputChange(idx, "amount", e.target.value)}
                    />
                  </TableCell>

                  <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                    <Switch checked={row.enabled} onChange={() => handleSwitchChange(idx)} />
                  </TableCell>

                  <TableCell align="center" padding={[1, 1, 1, 0.5]}>
                    <MDButton
                      color="error"
                      variant="text"
                      onClick={() => handleRemoveRow(idx)}
                      disabled={idx < defaultRows.length}
                    >
                      <Icon>delete</Icon>
                    </MDButton>
                  </TableCell>
                </TableRow>
              ))}

              {/* ---------------------- */}
              {/* ✅ TOTALS ROW ADDED */}
              {/* ---------------------- */}
              <TableRow
                style={{
                  background: "#ffffff",
                  fontWeight: "bold",
                  height: "48px",
                }}
              >
                <TableCell>
                  <MDTypography sx={{
                    marginLeft: "16px",   // change as needed
                    fontSize: "16px",     // change as needed
                    fontWeight: "bold"    // optional
                  }}>
                    Totals
                  </MDTypography>
                </TableCell>

                <TableCell align="center">
                  <MDTypography sx={{fontWeight:"bold",fontSize: "16px"}}>{totalFormatted}</MDTypography>
                </TableCell>

                <TableCell />
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        </MDBox>
      </MDBox>
    </MDBox>
  );
}

export default CashUseTable;
