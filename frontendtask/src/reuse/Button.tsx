import React from "react";
import "./button.scss";

interface ButtonProps {
  text: string;
  isSubmitting: boolean;
  isValid: boolean;
  dirty: boolean;
}

const Button = ({ text, isSubmitting, isValid, dirty }: ButtonProps) => {
  return (
    <div className="btn-parent">
      <button
        className={`btn-submit ${isSubmitting || !(isValid && dirty) ? "color-grey" : "color-wine"} `}
        type="submit"
        disabled={isSubmitting || !(isValid && dirty)}
      >
        {text}
      </button>
    </div>
  );
};

export default Button;
