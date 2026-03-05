import { pool } from "../config/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";
import { error } from "node:console";
import { ServiceResponse ,SignupPayload,User } from "./UserServicesInterface";


const UserServices = {
  async getUserByEmail(email: string): Promise<ServiceResponse<User>> {
    try {
      const [rows] = await pool.execute<User[]>(
        "SELECT * FROM users WHERE email = ? ",
        [email]
      );
      
      // return
      if (rows.length > 0) {
        return {
          status: true,
          message: "User found successfully",
          data: rows,
        };
      }

      return {
        status: true,
        message: "User not found with given email",
        data: [],
      };
    } catch (err: any) {
      console.log("error:",err.message);
      throw error;
    }
  },
  
  async getUserByUserName(userName: string): Promise<ServiceResponse<User>> {
    try {
      const [rows] = await pool.execute<User[]>(
        "SELECT * FROM users WHERE userName = ? ",
        [userName]
      );

      if (rows.length > 0) {
        return {
          status: true,
          message: "User found successfully",
          data: rows,
        };
      }

      return {
        status: true,
        message: "User not found with given email",
        data: [],
      };
    } catch (err: any) {
      console.log("error: ",err.message);
      throw error;
    }
  },

  async signup(payload: SignupPayload): Promise<ServiceResponse<User>> {
    const {
      userName,
      email,
      password,
    } = payload;

    try {
      const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO users 
         (userName, email, password) 
         VALUES (?, ?, ?)`,
        [userName, email, password]
      );
      const [rows] = await pool.execute<User[]>(
        "SELECT *  FROM users WHERE id = ?",
        [result.insertId]
      );
      return {
        status: true,
        message: "User signup successfully",
        data: rows,
      };
    } catch (err: any) {
      return {
        status: false,
        message: err.message,
        data: [],
      };
    }
  },

  async updatePassword(payload: SignupPayload): Promise<ServiceResponse<User>>{
     const {
      userName,
      email,
      password,
    } = payload;

    try {
      const [result] = await pool.execute<ResultSetHeader>(
        `UPDATE users SET password = ? WHERE userName= ? AND email = ?`,
        [password ,userName, email]
      );

      const [rows] = await pool.execute<User[]>(
        "SELECT * FROM users WHERE id = ?",
        [result.insertId]
      );

      return {
        status: true,
        message: "User password update successfully",
        data: rows,
      };
    } catch (err: any) {
      return {
        status: false,
        message: err.message,
        data: [],
      };
    }

  }
};

export default UserServices;
