// Sample data: replace with API calls later
export const samples = [
  { code: "WL-20261226-009", source: "North Tank", status: "nonCompliant" },
  { code: "WL-20261226-008", source: "North Tank", status: "received" },
  { code: "WL-20261224-006", source: "South Tank", status: "compliant" },
];
export const parameters = [
  { id: "freeChlorine", min: 0.2, max: 0.5, value: 0.4 },
  { id: "turbidity", min: 0, max: 5, value: 1 },
  { id: "ph", min: 6.5, max: 8.5, value: 8.8 },
  { id: "tds", min: 0, max: 600, value: 300 },
  { id: "conduactity", min: 0, max: 2000, value: 500 },
];
export const users = [
  { name: "Ahmed", role: "manager",password:"password" },
  { name: "Said", role: "analyst" },
  { name: "Sara", role: "analyst" },
];
