export const transformMonthlyExpenses = (scenarios) => {
  const monthlyExpensesTableData = [];
  let scenarioIDs = {};

  if (scenarios?.length >= 0) {
    scenarios.forEach((scenario, index) => {
      scenario?.monthlyExpenses?.forEach((expense) => {
        let existingExpense = monthlyExpensesTableData.find(
          (item) => item.expense === expense.name
        );
        if (!existingExpense) {
          scenarioIDs[`scenario${index}`] = scenario.scenarioId;
          // Create a new object if it doesn't exist
          existingExpense = {
            id: expense.id,
            scenarioId: scenario.scenarioId,
            expense: expense.name,
            actual: formatValue(expense?.amount),
            group: expense?.expense_category?.group,
          };
          monthlyExpensesTableData.push(existingExpense);
        }
        if (scenarios.length > 1) {
          // Add the scenario-specific data
          existingExpense[`scenario${index}`] = formatValue(expense?.amount);
        }
      });
    });
  }

  return { monthlyExpensesTableData, scenarioIDs };
};

// Helper function to format values
const formatValue = (value) => {
  if (typeof value === "number") {
    return `$${(value / 100).toFixed(2)}`; // Format numbers as USD currency
  }
  return value || "N/A"; // Return strings as-is or "N/A" if undefined
};
