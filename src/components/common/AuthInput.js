import React from "react";

const AuthInput = ({
  label,
  type,
  name,
  value,
  onChange,
  error,
  ...rest
}) => (
  <div className=" my-2">
    <label className="form-label">{label}</label>
    <input
      type={type}
      className={`form-control${error ? " is-invalid" : ""}`}
      name={name}
      value={value}
      onChange={onChange}
      {...rest}
    />
    {error && <div className="invalid-feedback">{error}</div>}
  </div>
);

export default AuthInput; 