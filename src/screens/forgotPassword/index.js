import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import InputField from "../../components/inputField";
import PrimaryButton from "../../components/primaryButton";
import { forgotPassword } from "../../redux/reducers/authSlice";
import { showToast } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const ForgotPassword = () => {
  const navigate = useNavigate();


  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
  } = useForm({ mode: "onBlur" });


  const onClickSend = (data) => {
    forgotPassword(data).then(res => {
      showToast(Strings.otpSentToEmail)
      navigate("/auth/verify-otp", {
        state: {
          emailId: data.emailId,
        }
      });
    }).catch(_err => { })
  };

  return (
    <div>
      <InputField
        leftIcon={Assets.Icons.mail}
        placeholder={Strings.enterEmailAddress}
        type={"email"}
        register={register("emailId", {
          required: "Email Id is required",
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
            message: "Enter a valid email address",
          },
        })}
        error={errors.emailId}
        messages={errors}
        name={"emailId"}
        className={"mt-2"}
      />
      <PrimaryButton
        title={Strings.send}
        className="login-button"
        onPress={handleSubmit(onClickSend)}
      />
    </div>
  );
};

export default ForgotPassword;
