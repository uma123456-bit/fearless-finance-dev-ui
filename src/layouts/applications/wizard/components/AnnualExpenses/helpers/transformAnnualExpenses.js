export const transformAnnualExpenses = (scenarios) => {
  const annualExpensesTableData = [];

  if (scenarios?.length >= 0) {
    scenarios.forEach((scenario, index) => {
      scenario?.annualExpenses?.forEach((expense) => {
        let existingExpense = annualExpensesTableData.find((item) => item.expense === expense.name);
        if (!existingExpense) {
          // Create a new object if it doesn't exist
          existingExpense = {
            id: expense.id,
            expense: expense.name,
            scenarioId: scenario.scenarioId,
            actual: formatValue(expense?.amount),
            group: "purple", // Default group color
          };
          annualExpensesTableData.push(existingExpense);
        }
        if (scenarios.length > 1) {
          // Set the group color based on the scenario index
          existingExpense[`scenario${index}`] = formatValue(expense?.amount);
        }
        // Add the scenario-specific data
      });
    });
  }

  return { annualExpensesTableData };
};

// Helper function to format values
const formatValue = (value) => {
  if (typeof value === "number") {
    return `$${(value / 100).toFixed(2)}`; // Format numbers as USD currency
  }
  return value || "N/A"; // Return strings as-is or "N/A" if undefined
};
