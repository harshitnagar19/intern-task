import React, { useState } from "react";
import logo from "../asset/logo.png";

import "./structure.scss";
import Button from "../reuse/Button";
import { Formik, Form } from "formik";
import { useNavigate } from "react-router-dom";
import { routes } from "../utils/routes";

const Structure = ({
  validationSchema,
  initialValues,
  onSubmitHandle,
  content,
  children,
  buttonText,
  customClass,
  showForgetPassword = false,
  isSubHeading = false,
  navigateText,
  navigateHandle,
  navigateTextHeading
}: any) => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="logo">
        <img className="img" src={logo} alt="" />
      </div>
      <div className="parent-form-box">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmitHandle}
          validateOnChange={true}
          validateOnBlur={false}
        >
          {({ isSubmitting, isValid, dirty }) => (
            <Form className="form-box">
              <div className={`heading-parent `} style={customClass}>
                <h1 className="form-box-heading">{content}</h1>
                {isSubHeading && (
                  <p className="sub-heading">
                    No worries, we’ll set new password for you.
                  </p>
                )}
              </div>

              <div className="inp-parent">
                <div className="inp-wrapper-parent">{children}</div>
                {showForgetPassword && (
                  <div>
                    <p className="fgt-pass">
                      <span
                        onClick={() => {
                          navigate(routes.ForgetPassword || "/forget-password");
                        }}
                      >
                        Forgot Password?{" "}
                      </span>
                    </p>
                  </div>
                )}
              </div>
              <Button
                text={buttonText}
                isSubmitting={isSubmitting}
                isValid={isValid}
                dirty={dirty}
              />
              <div className="signup-heading">
                {navigateTextHeading}
                {" "}
                <span className="signup-now" onClick={navigateHandle}>
                  {navigateText}
                </span>{" "}
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Structure;
