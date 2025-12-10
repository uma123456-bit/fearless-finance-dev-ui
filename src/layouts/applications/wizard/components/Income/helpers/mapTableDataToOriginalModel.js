export function mapTableDataToOriginalModel(rowData, originalModel) {
  // Clone the original model to avoid mutating it
  const updatedModel = JSON.parse(JSON.stringify(originalModel));

  // Iterate over the table data
  rowData.forEach((row) => {
    // Find the corresponding entry in the original model
    const originalEntry = updatedModel.incomes.find((income) => income.label === row.income);

    if (originalEntry) {
      // Map the updated fields back to the original model
      originalEntry.pay_before_tax_cents = parseInt(row.default.replace("$", "")) * 100 || 0;

      // Handle scenario-specific data
      Object.keys(row).forEach((key) => {
        if (key.startsWith("scenario")) {
          const scenarioIndex = parseInt(key.replace("scenario", ""), 10) - 1;
          if (updatedModel.scenarios[scenarioIndex]) {
            updatedModel.scenarios[scenarioIndex].pay_before_tax_cents =
              parseInt(row[key].replace("$", "")) * 100 || 0;
          }
        }
      });
    }
  });

  return updatedModel;
}
