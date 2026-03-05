import { Request, Response } from "express";
import UserServices from "../Services/UserServices";
import hashPassword from "../utils/password/hashPassword";
import verifyPassword from "../utils/password/verifyPassword";
import { generateToken } from "../utils/token/generateToken";
import {
  userSignUpValidationSchema,
  userLoginValidationSchema,
  userForgetPasswordValidationSchema,
} from "../Validations/UserValidation";
import { UserControllers } from "./userControllerInterface";


const   userControllers: UserControllers = {
  signup: async (req, res): Promise<Response> => {
    try {
      const { value, error } = userSignUpValidationSchema.validate(req.body);

      if (error) {
        return res.status(400).send({
          status: false,
          message: error.message,
          data: [],
        });
      }

      const existingUser = await UserServices.getUserByEmail(value.email);
      if (existingUser.data.length > 0) {
        return res.status(400).send({
          status: false,
          message: "User already register with given email",
          data: [],
        });
      }

      const existingUserName = await UserServices.getUserByUserName(
        value.userName,
      );

      if (existingUserName.data.length > 0) {
        return res.status(400).send({
          status: false,
          message: "User already register with given username",
          data: [],
        });
      }

      const hashedPassword = await hashPassword(value.password);
      value.password = hashedPassword;

      const registerUser = await UserServices.signup(value);

      if (registerUser.status !== true) {
        return res.status(500).send({
          status: false,
          message: `Error at signup service while signup user ${registerUser.message}`,
          data: [],
        });
      }

      const userObj = { ...registerUser.data[0] };
      delete (userObj as any).password;

      const token = generateToken({
        email: userObj.email,
      });

      return res.status(200).send({
        status: true,
        message: "User signup successfully",
        data: [{ ...userObj, token }],
      });
    } catch (err: any) {
      return res.status(500).send({
        status: false,
        message: `Error at signup controller while signup user ${err.message}`,
        data: [],
      });
    }
  },

  login: async (req, res): Promise<Response> => {
    try {
      const { value, error } = userLoginValidationSchema.validate(req.body);

      if (error) {
        return res.status(400).send({
          status: false,
          message: error.message,
          data: [],
        });
      }

      const user = await UserServices.getUserByUserName(value.userName);

      if (user.status === false) {
        return res.status(500).send({
          status: false,
          message: "Error at server in user login",
          data: [],
        });
      }

      if (user.data.length === 0) {
        return res.status(400).send({
          status: false,
          message: "User not register with entered username",
          data: [],
        });
      }

      const isPasswordCorrect = await verifyPassword(
        value.password,
        user.data[0]?.password,
      );

      if (!isPasswordCorrect) {
        return res.status(400).send({
          status: false,
          message: "Invalid password",
          data: [],
        });
      }

      const userObj = { ...user.data[0] };
      delete (userObj as any).password;

      const token = generateToken({
        email: userObj.email,
      });

      return res.status(200).send({
        status: true,
        message: "User login successfully",
        data: [{ ...userObj, token }],
      });
    } catch (err: any) {
      return res.status(500).send({
        status: false,
        message: `Error in login controller at user login, ${err.message}`,
        data: [],
      });
    }
  },
  forgetPassword: async (req, res): Promise<Response> => {
    try {
      const { value, error } = userForgetPasswordValidationSchema.validate(
        req.body,
      );
      if (error) {
        return res.status(400).send({
          status: false,
          message: error.message,
          data: [],
        });
      }
      const existingUser = await UserServices.getUserByEmail(value.email);
      const existingUserName = await UserServices.getUserByUserName(
        value.userName,
      );

      if (existingUser.status === false) {
        return res.status(500).send(existingUser);
      }
      if (existingUserName.status === false) {
        return res.status(500).send(existingUser);
      }

      if (existingUser.data.length <= 0) {
        return res.status(400).send({
          status: false,
          message: "User not register with given email",
          data: [],
        });
      }
      if (existingUserName.data.length <= 0) {
        return res.status(400).send({
          status: false,
          message: "User not register with given username",
          data: [],
        });
      }

      const hashedPassword = await hashPassword(value.password);
      value.password = hashedPassword;

      const registerUser = await UserServices.updatePassword(value);

      if (registerUser.status !== true) {
        return res.status(500).send({
          status: false,
          message: `Error at signup service while signup user ${registerUser.message}`,
          data: [],
        });
      }

      const userObj = { ...registerUser.data[0] };
      delete (userObj as any).password;
      const token = generateToken({
        email: userObj.email,
      });

      return res.status(200).send({
        status: true,
        message: "User password updated successfully",
        data: [{ ...userObj, token }],
      });
    } catch (err: any) {
      return res.status(500).send({
        status: false,
        message: `Error in forget password controller, ${err.message}`,
        data: [],
      });
    }
  },

  getUserDetail: async (req, res): Promise<Response> => {
    try {
      if (!req.user || typeof req.user === "string") {
        return res.status(401).json({
          status: false,
          message: "Unauthorized",
          data: [],
        });
      }
      const value = req.user;
      const existingUser = await UserServices.getUserByEmail(value.email);
      if (existingUser.status === false) {
        return res.status(500).send(existingUser);
      }
      if (existingUser.data.length <= 0) {
        return res.status(400).send({
          status: false,
          message: "User not register with given email",
          data: [],
        });
      }

      return res.status(200).send({
        status: true,
        message: "User detail fetch successfully",
        data: [existingUser],
      });
    } catch (err: any) {
      return res.status(500).send({
        status: false,
        message: `Error in getUserDetail controller, ${err.message}`,
        data: [],
      });
    }
  },
};

export default userControllers;
