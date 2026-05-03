// Helper to determine if a member has been initiated into the Great Work.
// Once approved into Nigredo, members progress through albedo, citrinitas, rubedo —
// all of which retain initiation access.
export const INITIATED_STATUSES = ['approved', 'albedo', 'citrinitas', 'rubedo'];

export function isInitiated(membership) {
  return !!membership && INITIATED_STATUSES.includes(membership.nigredo_status);
}