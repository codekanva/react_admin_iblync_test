import React from "react";
import { useForm } from "react-hook-form";
import Strings from "../../utils/strings";
import FormInput from "../formInput";
import PrimaryButton from "../primaryButton";
import SecondaryButton from "../secondaryButton";
import "./styles.scss";

const ChangePassword = ({ onClickDelete, onClickSave }) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    watch
  } = useForm({ mode: "onBlur" });

  const newPassword = watch("newPassword");

  const onSubmit = (data) => {
    onClickSave(data);
  };
  return (
    <div className="change-password-container mb-5">

      <FormInput
        className="mt-3"
        label={Strings.oldPassword}
        register={register("oldPassword", {
          required: "Old Password is required",
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_+=<>?/])[A-Za-z\d!@#$%^&*()\-_+=<>?/]{8,}$/,
            message:
              "Old Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
          },
        })}
        placeholder={Strings.enterOldPassword}
        type={"password"}
        error={errors.oldPassword}
        messages={errors}
        name={"oldPassword"}
      />

      <FormInput
        className="mt-3"
        label={Strings.newPassword}
        register={register("newPassword", {
          required: "New Password is required",
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_+=<>?/])[A-Za-z\d!@#$%^&*()\-_+=<>?/]{8,}$/,
            message:
              "New Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
          },
        })}
        placeholder={Strings.enterNewPassword}
        type={"password"}
        error={errors.newPassword}
        messages={errors}
        name={"newPassword"}
      />

      <FormInput
        className="mt-3"
        label={Strings.confirmPassword}
        register={register("confirmPassword", {
          required: "Confirm Password is required",
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_+=<>?/])[A-Za-z\d!@#$%^&*()\-_+=<>?/]{8,}$/,
            message:
              "Confirm Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
          },
          validate: (value) =>
            value === newPassword || "Passwords do not match",
        })}
        placeholder={Strings.confirmNewPassword}
        type={"password"}
        error={errors.confirmPassword}
        messages={errors}
        name={"confirmPassword"}
      />

      <div className="change-password-buttons">
        <SecondaryButton
          title={Strings.cancel}
          onPress={onClickDelete}
          className="change-password-item-button"
        />
        <PrimaryButton
          title={Strings.save}
          className="change-password-item-button"
          onPress={handleSubmit(onSubmit)}
        />
      </div>
    </div>
  );
};

export default ChangePassword;
