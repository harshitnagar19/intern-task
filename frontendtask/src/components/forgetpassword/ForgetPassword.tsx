import React, { useState } from "react";
import Structure from "../Structure";
import Input from "../../reuse/Input";
import * as Yup from "yup";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { notifyError } from "../../reuse/toast/tostify";
import { routes } from "../../utils/routes";
const ForgetPassword = () => {
  const [showPassword, setShowPassword] = useState(true);
  const navigate = useNavigate();
  const URL = import.meta.env.VITE_API_URL
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    username: Yup.string()
      .min(4, "Name must be at least 4 characters")
      .max(20, 'Username must not exceed 20 characters')
      .matches(/^[a-zA-Z0-9_]+$/)
      .required("Name is required"),
    newpassword: Yup.string()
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
        content={"Forgot Password"}
        validationSchema={validationSchema}
        customClass={{ padding: "51px 150px 34px 152px" }}
        initialValues={{ email: "", username: "", newpassword: "" }}
        onSubmitHandle={async(values: any) => {
          try {
            const response = await axios.post(`${URL}/user/forget-password`, {
              userName: values.username,
              email: values.email,
              password: values.newpassword,
            });
            // console.log("console",response.data.data[0].token)
            // console.log("console", response.data);
            if (response.data.status) {
              navigate(routes.Login || "/login");
            } else {
              notifyError(response?.data?.message || "Error to forget password");
            }
          } catch (err: any) {
            // console.log(err?.response?.data?.message)
            notifyError(err?.response?.data?.message || "Error to forget password");
          }
          
        }}
        buttonText={"Save"}
        isSubHeading={true}
        
        navigateHandle={()=>{ navigate(routes.Signup || "/signup")}}
        navigateTextHeading={"Back to"}
        navigateText={"Sign-In"}
      >
        <Input
          icon={<i className='pi pi-user' ></i>}
          placeholder={"Username"}
          name={"username"}
          type={"text"}
          maxWordLimit={20}
        />
        <Input
          icon={<i className='pi pi-envelope' ></i> }
          placeholder={"Email"}
          name={"email"}
          type={"text"}
        />
        <Input
          icon={showPassword ?<i className='pi pi-eye' ></i> :<i className='pi pi-eye-slash' ></i> }
          placeholder={"New Password"}
          name={"newpassword"}
          type={showPassword ? "password" : "text"}
          maxWordLimit={20}
          onIconClick={(e: any) => {
            setShowPassword(!showPassword);
          }}
        />
      </Structure>
    </div>
  );
};

export default ForgetPassword;
