import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import readAppConfig from "../app.configRead/readAppConfig";


const fileData = readAppConfig();

const { jwtkey  } = fileData;
const JWT_SECRET = jwtkey.JWT_SECRET;
const JWT_EXPIRES_IN = jwtkey.JWT_EXPIRES_IN;

export const generateToken = ({email }:any) => {
  try {
    const payload = {email };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    return token;
  } catch (err) {
    throw new Error("Token generation failed");
  }
};