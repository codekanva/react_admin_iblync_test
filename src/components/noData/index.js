import Lottie from "lottie-react";
import React from "react";
import Assets from "../../assets";
import "./styles.scss";

const NoData = () => {
  return (
    <div>
      <div className="container-nodata">
        <Lottie
          animationData={Assets.Lottie.noData}
          loop={true}
          className="lottie-no-data"
        />
      </div>
    </div>
  );
};

export default NoData;
