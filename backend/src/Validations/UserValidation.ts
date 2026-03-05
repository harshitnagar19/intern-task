import Joi from "joi";

// signup schema
export const userSignUpValidationSchema = Joi.object({

  userName: Joi.string().trim().min(3).max(45).required().messages({
    "string.base": "Username should be a type of text",
    "string.empty": "Username cannot be empty",
    "string.min": "Username should have at least 3 characters",
    "string.max": "Username should not exceed 30 characters",
    "any.required": "Username is required",
  }),

  email: Joi.string().trim().lowercase().email().required().messages({
    "string.email": "Please provide a valid email",
    "any.required": "Email is required",
  }),

  password: Joi.string().trim().min(4).required().messages({
    "string.min": "Password should have at least 6 characters",
    "any.required": "Password is required",
  }),

}).required();


// login schema 
export const userLoginValidationSchema = Joi.object({

  userName: Joi.string().trim().min(3).max(45).required().messages({
    "string.base": "Username should be a type of text",
    "string.empty": "Username cannot be empty",
    "string.min": "Username should have at least 3 characters",
    "string.max": "Username should not exceed 30 characters",
    "any.required": "Username is required",
  }),
  password: Joi.string().trim().required().messages({
    "any.required": "Password is required",
  }),
}).required();


// forget password schema
export const userForgetPasswordValidationSchema = Joi.object({

  userName: Joi.string().trim().min(3).max(45).required().messages({
    "string.base": "Username should be a type of text",
    "string.empty": "Username cannot be empty",
    "string.min": "Username should have at least 3 characters",
    "string.max": "Username should not exceed 30 characters",
    "any.required": "Username is required",
  }),

  email:Joi.string().trim().lowercase().email().required().messages({
    "string.email": "Please provide a valid email",
    "any.required": "Email is required",  
  }),
  password: Joi.string().trim().required().messages({
    "any.required": "Password is required",
  }),
}).required();