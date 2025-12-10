export const transformAssetsData = (scenarios) => {
  const assetsTableData = [];

  if (scenarios?.length >= 0) {
    // Iterate through the first scenario
    scenarios[0]?.accounts?.forEach((account) => {
      const asset = {
        name: account?.saving_account_type?.name,
        balance: formatValue(account?.amount_cents),
      };
      assetsTableData.push(asset);
    });
  }

  return { assetsTableData };
};
