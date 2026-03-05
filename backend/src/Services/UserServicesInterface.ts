import { RowDataPacket } from "mysql2";

export interface SignupPayload {
  userName: string;
  email: string;
  password: string;
}

 export interface User extends RowDataPacket{
  userName: string;
  email: string;
  password: string;
}

 export interface ServiceResponse<T> {
  status: boolean;
  message: string;
  data: T[];
}