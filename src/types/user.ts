export interface User {
  id: number;
  username: string;
  email: any;
  role: "customer" | "admin" | "staff";
}