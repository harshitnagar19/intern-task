import React, { useState } from "react";
import * as Yup from "yup";
import Structure from "../Structure";
import Input from "../../reuse/Input";
import axios from "axios";
import { notifyError } from "../../reuse/toast/tostify";
import { useNavigate } from "react-router-dom";
import { routes } from "../../utils/routes";


interface LoginFormValues {
  username: string;
  password: string;
}
const Login = () => {
  const [showPassword, setShowPassword] = useState<boolean>(true);
  const URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();
  const validationSchema = Yup.object({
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
  }).required();
  return (
    <div>
      <Structure
        content={"Back to your account"}
        validationSchema={validationSchema}
       
        initialValues={{ username: "", password: "" }}
        onSubmitHandle={async (values: LoginFormValues) => {
          try {
            const response = await axios.post(`${URL}/user/login`, {
              userName: values.username,
              password: values.password,
            });
            if (response.data.status) {
              localStorage.setItem("token", response.data.data[0].token);
              navigate(routes.Dashboard || "/dashboard");
            } else {
              notifyError(response?.data?.message || "Error while login");
            }
          } catch (err: any) {
            notifyError(err?.response?.data?.message || "Error while login");
          }
        }}
        buttonText={"Sign In"}
        showForgetPassword={true}
        navigateHandle={() => {
          navigate(routes.Signup || "/signup");
        }}
        navigateTextHeading={"Don't have an account ?"}
        navigateText={"Sign-Up"}
      >
        <Input
          icon={<i className='pi pi-user' ></i>}
          placeholder={"Username"}
          name={"username"}
          type={"text"}
          maxWordLimit={20}
        />
        <Input
          icon={!showPassword ?<i className='pi pi-eye-slash' ></i>: <i className='pi pi-eye' ></i> }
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

export default Login;
