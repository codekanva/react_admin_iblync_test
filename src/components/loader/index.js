import React, { forwardRef, useState } from "react";
import Assets from "../../assets";
import "./styles.scss";

function Loader() {
  const [loaders, setLoader] = useState(false);
  // const [setIsAuthPage] = useState(false);

  const setLoaderStatus = (status) => {
    // let url = window.location.href;
    // setIsAuthPage(url.includes("auth"));
    setLoader(status);
  };
  Loader.defaultProps = {
    setLoaderStatus,
    loaders,
  };
  return (
    <div>
      {loaders ? (
        <div className="container-modal">
          <img
            src={Assets.Images.loader}
            alt={"loader"}
            className="rotating-image"
          />
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}

const LoaderRef = forwardRef(Loader);
export default LoaderRef;
