export const incomeTransformData = (scenarios) => {
  const incomeTableData = [];
   const spouseIncomeTableData = [
    {
      income: "Pretax Annual Salary",
      default: "$0.00",
      pay_before_tax_cents: "$0.00",
      scenario1: "$0.00",
      scenario2: "$0.00",
    },
    {
      income: "Net Amount Per Pay Period",
      default: "$0.00",
      pay_after_tax_cents: "$0.00",
      scenario1: "$0.00",
      scenario2: "$0.00",
    },
    {
      income: "Pay Periods Per Year",
      default: "$0.00",
      pay_after_tax_frequency: "$0.00",
      scenario1: "$0.00",
      scenario2: "$0.00",
    },
  ];
  const isMarried = false;

  if (scenarios?.length >= 0) {
    scenarios.forEach((scenario, index) => {
      // Handle other variables dynamically
      const variables = [
        { key: "label", label: "Income Label", scenarioId: scenario.scenarioId },
        // {
        //   key: "pay_before_tax_cents",
        //   label: "Pretax Annual Salary",
        //   scenarioId: scenario.scenarioId,
        // },
        // {
        //   key: "pay_after_tax_cents",
        //   label: "Net Amount Per Pay Period",
        //   scenarioId: scenario.scenarioId,
        // },
        // {
        //   key: "pay_after_tax_frequency",
        //   label: "Pay Periods Per Year",
        //   scenarioId: scenario.scenarioId,
        // },
      ];

      variables.forEach((variable) => {
        let existingVariable = incomeTableData.find((item) => item.income === variable.label);

        scenario?.incomes?.forEach((income) => {
          if (!existingVariable) {
            // Create a new object if it doesn't exist
            existingVariable = {
              id: income.id,
              scenarioId: scenario.scenarioId,
              income: variable.label,
              key: variable.key,
              default: formatValue(income?.[variable.key]),
            };
            incomeTableData.push(existingVariable);
          }
          // Add the scenario-specific data
          if (scenarios.length > 1) {
            existingVariable[`scenario${index + 1}`] = formatValue(income?.[variable.key]);
          }
        });

        // Handle annualIncomes array
        scenario?.annualIncomes?.forEach((annualIncome) => {
          let existingAnnualIncome = incomeTableData.find(
            (item) => item.income === annualIncome.annual_after_tax_income_category?.name
          );

          if (!existingAnnualIncome) {
            // Create a new object if it doesn't exist
            existingAnnualIncome = {
              isAnnual: true,
              id: annualIncome.id,
              scenarioId: scenario.scenarioId,
              key: annualIncome.key,
              income: annualIncome.annual_after_tax_income_category?.name || "N/A",
              default: formatValue(annualIncome?.amount_cents),
            };
            incomeTableData.push(existingAnnualIncome);
          }
          if (scenarios.length > 1) {
            // Add the scenario-specific data
            // Add the scenario-specific data for annual incomes
            existingAnnualIncome[`scenario${scenario.scenarioId}`] = formatValue(
              annualIncome?.amount_cents
            );
          }
        });

        if (scenarios.length > 1) {
          // Add the scenario-specific data
          existingVariable[`scenario${index}`] = formatValue(scenario?.incomes[0]?.[variable.key]);
        }
      });
    });
  }

  return { incomeTableData, spouseIncomeTableData, isMarried };
};

// Helper function to format values
const formatValue = (value) => {
  if (typeof value === "number") {
    return `$${(value / 100).toFixed(2)}`; // Format numbers as USD currency
  }
  return value || "N/A"; // Return strings as-is or "N/A" if undefined
};
