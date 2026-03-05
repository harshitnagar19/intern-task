import React, { useState } from "react";
import Structure from "../Structure";
import * as Yup from "yup";
import Input from "../../reuse/Input";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { notifyError } from "../../reuse/toast/tostify";
import { routes } from "../../utils/routes";

interface SignupFormValues {
  email: string;
  username: string;
  password: string;
}


const Signup = () => {
  const [showPassword, setShowPassword] = useState(true);
  const navigate = useNavigate();
  const URL = import.meta.env.VITE_API_URL;
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    username: Yup.string()
      .min(4, "Name must be at least 4 characters")
      .max(20, "Username must not exceed 20 characters")
      .matches(/^[a-zA-Z0-9_]+$/)
      .required("Name is required"),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters long")
      .max(20, "Password must be at max 20 characters long")
      .matches(/[0-9]/, "Password requires a number")
      .matches(/[a-z]/, "Password requires a lowercase letter")
      .matches(/[A-Z]/, "Password requires an uppercase letter")
      .matches(/[^a-zA-Z0-9]/, "Password requires a special character"),
  });
  return (
    <div>
      <Structure
        content={"Create an account"}
        validationSchema={validationSchema}
        initialValues={{ email: "", username: "", password: "" }}
        customClass={{ padding: "63px 150px 56px 152px" }}
        onSubmitHandle={async (values: SignupFormValues) => {
          try {
            const response = await axios.post(`${URL}/user/signup`, {
              userName: values.username,
              email: values.email,
              password: values.password,
            });
            if (response.data.status) {
              localStorage.setItem("token", response.data.data[0].token);
              navigate(routes.Dashboard || "/dashboard");
            } else {
              notifyError(response?.data?.message || "Error while signup");
            }
          } catch (err: any) {
            // console.log(err?.response?.data?.message)
            notifyError(err?.response?.data?.message || "Error while signup");
          }
        }}
        buttonText={"Sign up"}
        navigateHandle={() => {
          navigate(routes.Login || "/login");
        }}
        navigateTextHeading={"have an account ? "}
        navigateText={"Sign-In "}
      >
        <Input
          icon={<i className='pi pi-envelope ' ></i>}
          placeholder={"Email"}
          name={"email"}
          type={"text"}
        />
        <Input
          icon={<i className='pi pi-user' ></i>}
          placeholder={"Username"}
          name={"username"}
          type={"text"}
          maxWordLimit={20}
        />
        <Input
          icon={showPassword ?<i className='pi pi-eye' ></i> :<i className='pi pi-eye-slash' ></i>}
          placeholder={"Password"}
          name={"password"}
          type={showPassword ? "password" : "text"}
          maxWordLimit={20}
          onIconClick={() => {
            setShowPassword(!showPassword);
          }}
        />
      </Structure>
    </div>
  );
};

export default Signup;
