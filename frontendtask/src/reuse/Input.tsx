import React from "react";
import "./input.scss";
import { ErrorMessage, Field } from "formik";

const Input = ({
  icon,
  placeholder,
  name,
  type,
  onIconClick,
  maxWordLimit,
}: any) => {
  return (
    <div className="inp-wrapper">
      <Field name={name}>
        {({ field, form }: any) => (
          <input
            {...field}
            className="inp"
            type={type}
            placeholder={placeholder}
            maxLength={maxWordLimit}
            onChange={(e) => {
              field.onChange(e); // update value
              form.setFieldTouched(name, true, false); // 👈 mark touched on typing
            }}
          />
        )}
      </Field>

      <div className="err-parent">
        <ErrorMessage name={name} component="div" className="err-message" />
      </div>

      <div className="user-icon" onClick={onIconClick}>
        {icon}
        {/* <img src={icon} alt="" className="icon-img" /> */}
      </div>
    </div>
  );
};

export default Input;
