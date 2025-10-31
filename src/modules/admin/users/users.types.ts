export type TUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "agent" | "cashier" | "user";
  status?: "active" | "inactive";
};

