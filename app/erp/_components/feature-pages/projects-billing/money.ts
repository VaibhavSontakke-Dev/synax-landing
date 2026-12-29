export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const share = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 1000) / 10 : 0);
