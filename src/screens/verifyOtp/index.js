import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PrimaryButton from "../../components/primaryButton";
import { forgotPassword, verifyOtp } from "../../redux/reducers/authSlice";
import { showToast } from "../../utils";
import Strings from "../../utils/strings";
import "./styles.scss";

const VerifyOtp = () => {

  const navigate = useNavigate();
  let location = useLocation();
  const { state } = location;
  const [emailId, _setEmailId] = useState(state?.emailId);
  const [countdown, setCountdown] = useState(120);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];

  const onClickSend = () => {
    const otpValue = otp.join("")

    if (`${otpValue}`.length < 6) {
      showToast("Please enter OTP", "error")
      return
    }
    let request = {
      "emailId": emailId,
      "otp": parseInt(otpValue)
    }
    verifyOtp(request).then(res => {
      showToast(Strings.otpVerifiedSuccess)
      navigate("/auth/password-reset", {
        state: {
          emailId: emailId
        }
      });
    }).catch(_err => { })
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prevCountdown) =>
        prevCountdown > 0 ? prevCountdown - 1 : 0
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);


  const showResendText = countdown === 0;


  const triggerNewOtp = () => {
    let request = {
      "emailId": emailId
    }
    forgotPassword(request).then(res => {
      setCountdown(120)
      setOtp(["", "", "", "", "", ""])
    }).catch(err => {

    })
  }


  const handleChange = (index, value) => {
    if (!isNaN(value) && value !== "") {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (index < 5) {
        inputRefs[index + 1].current.focus();
      }
    } else if (value === "") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
      if (index > 0) {
        inputRefs[index - 1].current.focus();
      }
    }
  };

  return (
    <div>
      <label className="auth-description">A verification code has been sent to the registered email. This code is valid for the next {countdown} seconds.</label>

      <div className="otp-input-container">
        {otp.map((digit, index) => (
          <input
            key={index}
            type="text"
            maxLength="1"
            className="otp-input"
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            ref={inputRefs[index]}
          />
        ))}

      </div>
      {showResendText && (
        <div className="resend-otp-text-container">
          <p
            className="resend-otp-text"
            onClick={() => triggerNewOtp()}
          >
            Resend verification Code
          </p>
        </div>
      )}
      <PrimaryButton
        title={Strings.send}
        className="login-button mb-3"
        onPress={onClickSend}
      />
    </div>
  );
};

export default VerifyOtp;
