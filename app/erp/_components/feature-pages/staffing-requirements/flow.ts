/** The requirement's moves and who may make each, as in the ERP. Roles: 0 sales, 1 approver, 2 delivery manager, 3 admin. */
export const ROLES = [0, 1, 2, 3] as const;

export const MOVES = [
  { to: "submitted", roles: [0, 3] },
  { to: "review", roles: [1, 3] },
  { to: "approved", roles: [1, 3] },
  { to: "rejected", roles: [1, 3] },
  { to: "closed", roles: [2, 3] },
] as const;
