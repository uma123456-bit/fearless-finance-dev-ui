import { currencyFormatter } from "helpers/currencyFormatter";
import CategoriesMap, { AgGridSelect } from "./constants/expenseCategories";
import { useCreateTransaction } from "authentication/hooks/useCreateTransaction";

export let rowData = [];
export let inputRow = {};

const columns = [
  { headerName: "Transaction", field: "transaction", width: 400, editable: true, flex: 1 },
  {
    headerName: "Amount",
    field: "amount",
    width: 200,
    valueFormatter: (params) => {
      if (params.node.rowPinned == "top") {
        return params.colDef.headerName + "...";
      } else {
        return currencyFormatter(parseInt(params.data.amount), "$").toString();
      }
    },
    editable: true,
    flex: 1,
  },
  {
    headerName: "Transaction Date",
    field: "transaction_date",
    valueFormatter: (params) => {
      if (params.node.rowPinned == "top") {
        return params.colDef.headerName + "...";
      }
    },
    width: 100,
    editable: true,
    flex: 1,
  },
  {
    headerName: "Expense Category",
    field: "expense_category",
    cellEditor: "agRichSelectCellEditor",
    cellEditorParams: {
      values: ["Flex", "Groceries", "Annual"],
      cellRenderer: AgGridSelect,
      allowTyping: true,
      filterList: true,
      highlightMatch: true,
    },
    singleClickEdit: true,
    editable: true,
    width: 100,
    flex: 1,
  },
  { headerName: "Transaction Type", field: "transaction_type", width: 200, flex: 1 },
  { headerName: "ID", field: "id", width: 200, hide: true },
];

export function setRowData(newData) {
  rowData = newData;
  gridOptions.api.setGridOption("pinnedTopRowData", rowData);
}

export function setInputRow(newData) {
  inputRow = newData;
  gridOptions.api.setGridOption("rowData", [inputRow]);
}

function isEmptyPinnedCell({ node, value }) {
  return (node.rowPinned === "top" && value == null) || (node.rowPinned === "top" && value == "");
}

function createPinnedCellPlaceholder({ colDef }) {
  return colDef.field[0].toUpperCase() + colDef.field.slice(1) + "...";
}

export function isPinnedRowDataCompleted(params) {
  if (params.rowPinned !== "top") return;
  else {
    return true;
  }
}

const gridOptions = {
  rowData: rowData,
  columnDefs: columns,
  pinnedTopRowData: [inputRow],

  defaultColDef: {
    valueFormatter: (params) => {
      return isEmptyPinnedCell(params) ? createPinnedCellPlaceholder(params) : undefined;
    },
    resizable: true,
    sortable: true,
    filter: true,
  },

  getRowStyle: ({ node }) =>
    node.rowPinned ? { "font-weight": "bold", "font-style": "italic" } : 0,
  onRowValueChanged: (params) => {
    if (isPinnedRowDataCompleted(params)) {
      // save data
      setRowData([...rowData, inputRow]);
      //reset pinned row
      setInputRow({});
    }
  },
  editType: "fullRow",
};

const useTransactionsTable = (transactions) => {
  if (transactions) {
    rowData = transactions.map((transaction) => {
      return {
        id: transaction.id,
        transaction: transaction.name,
        amount: `${transaction.amount}`,
        expense_category: transaction.expense_category?.id ?? "N/A",
        transaction_type: transaction.transaction_type, // Adjust this as needed
        transaction_date: transaction.transaction_date,
      };
    });
    return { columns, rows: rowData, gridOptions };
  }
};

export { useTransactionsTable };
