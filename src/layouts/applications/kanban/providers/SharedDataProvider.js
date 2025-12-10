import { Savings } from "@mui/icons-material";
import PropTypes from "prop-types";
import { createContext, useContext, useState } from "react";

const SharedDataContext = createContext();

export const useSharedDataContext = () => {
  const context = useContext(SharedDataContext);
  if (!context) {
    throw new Error("useSharedDataContext must be used within a SharedDataProvider");
  }
  return context;
};

// Provider component
export const SharedDataProvider = ({ children }) => {
  const [sharedData, setSharedData] = useState({
    incomeTableData: {},
    spouseIncomeTableData: {},
    monthlyExpensesTableData: {},
    annualExpensesTableData: {},
    savingsTableData: {},
    debtTableData: {},
    retirementData: {},
    cashUseData: {},
    notes: {}, // Store notes for each step
    // Add other shared data as needed
  });

  const updateNote = (step, text) => {
    setSharedData((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [step]: text, // Update the note for the specific step
      },
    }));
  };

  return (
    <SharedDataContext.Provider value={{ sharedData, setSharedData, updateNote }}>
      {children}
    </SharedDataContext.Provider>
  );
};

SharedDataProvider.propTypes = {
  children: PropTypes.node.isRequired, // Ensure children is required
};
