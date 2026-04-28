import Lottie from "lottie-react";
import React from "react";
import Assets from "../../assets";
import "./styles.scss";
const Page404 = () => {
  return (
    <div>
      <Lottie
        animationData={Assets.Lottie.page404}
        loop={true}
        className="page-404"
      />
    </div>
  );
};

export default Page404;
