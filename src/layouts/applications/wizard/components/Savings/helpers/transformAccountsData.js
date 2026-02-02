export const transformAccountsData = (scenarios) => {
  const transformTableData = [];

  if (scenarios?.length > 0) {
    scenarios[0]?.accounts?.forEach((account) => {
      const amount = account?.amount_cents
        ? account.amount_cents / 100
        : 0;

      transformTableData.push(
        {
          name: account?.saving_account_type?.name,
          type: "Asset",
          balance: amount, 
        },
        {
          name: account?.saving_account_type?.name,
          type: "Debt",
          balance: amount, 
        }
      );
    });
  }

  return transformTableData;
};
