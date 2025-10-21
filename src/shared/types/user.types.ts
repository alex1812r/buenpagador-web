export type TUserRole = "guest" | "user" | "admin"

export type TUser = {
  id: string;
  name: string;
  email: string;
  role: TUserRole;
}

