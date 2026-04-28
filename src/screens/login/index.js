import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Assets from "../../assets";
import InputField from "../../components/inputField";
import PrimaryButton from "../../components/primaryButton";
import { login, saveUserData } from '../../redux/reducers/authSlice';
import Strings from "../../utils/strings";
import "./styles.scss";

const Login = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch()

  const [data, setData] = useState({
    emailId: '',
    password: ''
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
  } = useForm({ mode: "onBlur" });


  const onClickLogin = (data) => {
    login(data).then(res => {
      dispatch(saveUserData(res?.data))
      navigate("/main/dashboard");
    }).catch(_err => { })
  };

  const onClickForgotPassword = () => {
    navigate("/auth/forgot-password");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      console.log("Enter");

      handleSubmit(onClickLogin)()
    }
  }

  return (
    <div>
      <InputField
        leftIcon={Assets.Icons.active_user}
        placeholder={Strings.userName}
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
        onKeyDown={handleKeyDown}
      />
      <InputField
        leftIcon={Assets.Icons.lock}
        placeholder={Strings.password}
        className={"mt-4"}
        type={"password"}
        register={register("password", {
          required: "Password is required",
          pattern: {
            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_+=<>?/])[A-Za-z\d!@#$%^&*()\-_+=<>?/]{8,}$/,
            message:
              "Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
          }
        })}
        error={errors.password}
        messages={errors}
        name={"password"}
        onKeyDown={handleKeyDown}
      />
      <span onClick={onClickForgotPassword} className="forgot-password">
        {Strings.forgotPassword}
      </span>

      <PrimaryButton
        title={Strings.login}
        className="login-button"
        onPress={handleSubmit(onClickLogin)}
      />
    </div>
  );
};

export default Login;
