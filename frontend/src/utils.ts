export const formatUGX = (amount: number) => `UGX ${Math.round(amount).toLocaleString('en-US')}`;
