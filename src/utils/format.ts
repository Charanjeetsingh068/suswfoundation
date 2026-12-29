export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
export const orTba = (value: string | null | undefined) => value || 'TBA';
