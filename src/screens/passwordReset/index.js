import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import Assets from "../../assets";
import InputField from "../../components/inputField";
import PrimaryButton from "../../components/primaryButton";
import { resetPassword } from "../../redux/reducers/authSlice";
import { showToast } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const PasswordReset = () => {
  const navigate = useNavigate();
  let location = useLocation();
  const { state } = location;
  const [emailId, _setEmailId] = useState(state?.emailId);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const onClickConfirm = (data) => {
    const {
      newPassword,
      confirmPassword
    } = data;

    if (`${newPassword}`.trim() !== `${confirmPassword}`.trim()) {
      showToast(Strings.passwordDoesNotMatch)
      return
    }
    resetPassword({
      "password": newPassword,
      "emailId": emailId
    }).then(res => {
      navigate("/main/dashboard");
    }).catch(_err => { })
  };

  return (
    <div>
      <InputField
        leftIcon={Assets.Icons.lock}
        placeholder={Strings.enterNewPassword}
        type={"password"}
        register={register("newPassword", {
          required: "New Password is required",
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_+=<>?/])[A-Za-z\d!@#$%^&*()\-_+=<>?/]{8,}$/,
            message:
              "New Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
          },
        })}
        error={errors.newPassword}
        messages={errors}
        name={"newPassword"}
      />
      <InputField
        leftIcon={Assets.Icons.lock}
        placeholder={Strings.confirmNewPassword}
        className={"mt-4"}
        type={"password"}
        register={register("confirmPassword", {
          required: "New Password is required",
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_+=<>?/])[A-Za-z\d!@#$%^&*()\-_+=<>?/]{8,}$/,
            message:
              "Confirm Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
          },
        })}
        error={errors.confirmPassword}
        messages={errors}
        name={"confirmPassword"}
      />
      <PrimaryButton
        title={Strings.confirm}
        className="login-button"
        onPress={handleSubmit(onClickConfirm)}
      />
    </div>
  );
};

export default PasswordReset;
