import React, { forwardRef } from "react";
import { Controller } from "react-hook-form";
import FormErrorMessage from "../formErrorMessage";

const CustomController = forwardRef(
  (
    {
      control,
      name,
      render,
      showError = true,
      error,
      data,
      messages,
      register,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <div className={`${className}`}>
        <div>
          <Controller
            {...props}
            name={name}
            {...register}
            render={render}
            defaultValue={
              data?.value?.toString() == "" ? "" : data?.value?.toString()
            }
            control={control}
            ref={ref}
          />
        </div>
        <FormErrorMessage error={error} messages={messages} />
      </div>
    );
  }
);

export default CustomController;
