export const transformDebtData = (scenarios) => {
  const debtTableData = [];

  if (scenarios?.length >= 0) {
    scenarios[0]?.debts?.forEach((debt) => {
      // Create a new object if it doesn't exist
      const debtObj = {
        name: debt?.debt_type?.name,
        balance: formatValue(debt?.amount_cents),
      };
      debtTableData.push(debtObj);
    });
  }

  return { debtTableData };
};

// Helper function to format values
const formatValue = (value) => {
  if (typeof value === "number") {
    return `$${(value / 100).toFixed(2)}`; // Format numbers as USD currency
  }
  return value || "N/A"; // Return strings as-is or "N/A" if undefined
};
