import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import fs from "fs";
import path from "path";
import readAppConfig from "../utils/app.configRead/readAppConfig";

interface CustomRequest extends Request {
  user?: string | JwtPayload;
}

export const verifyToken = (
  req: CustomRequest,
  res: Response,
  next: NextFunction
): Response | void => {
  try {

    const fileData = readAppConfig();
    const {jwtkey} = fileData;// only if you really need it later


    if (!jwtkey.JWT_SECRET) {
      return res.status(500).send({
        status: false,
        message: "JWT_SECRET is not defined",
        data: [],
      });
    }

    // token from header
    const token = req.headers["token"] as string | undefined;

    if (!token) {
      return res.status(400).send({
        status: false,
        message: "Token is required in header",
        data: [],
      });
    }

    try {
      const decoded = jwt.verify(token, jwtkey.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).send({
        status: false,
        message: "Token is tampered or expired",
        data: [],
      });
    }
  } catch (err: any) {
    return res.status(500).send({
      status: false,
      message: `Internal server error in middleware while verifying token: ${err.message}`,
      data: [],
    });
  }
};
