export const transFormSavingsData = (scenarios) => {
  const savingsTableData = [];

  if (scenarios?.length >= 0) {
    // Iterate through the first scenario
    scenarios[0]?.accounts?.forEach((account) => {
      const savingsAccount = {
        account: account?.saving_account_type?.name,
        balance: formatValue(account?.amount_cents),
      };
      savingsTableData.push(savingsAccount);
    });
  }

  return { savingsTableData };
};

export const transformDebtData = (scenarios) => {
  const savingsTableData = [];

  if (scenarios?.length >= 0) {
    // Iterate through the first scenario
    scenarios[0]?.accounts?.forEach((account) => {
      const savingsAccount = {
        account: account?.saving_account_type?.name,
        balance: formatValue(account?.amount_cents),
      };
      savingsTableData.push(savingsAccount);
    });
  }

  return { savingsTableData };
};

// Helper function to format values
const formatValue = (value) => {
  if (typeof value === "number") {
    return `$${(value / 100).toFixed(2)}`; // Format numbers as USD currency
  }
  return value || "N/A"; // Return strings as-is or "N/A" if undefined
};
