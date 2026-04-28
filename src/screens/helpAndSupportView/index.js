import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import Assets from "../../assets";
import { getAllHelpAndSupportByModule } from "../../redux/reducers/commonSlice";
import "./styles.scss";

const HelpAndSupportView = () => {

  const location = useLocation();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const title = location.state?.title || '';

  const data = useSelector((state) => state.common?.helpAndSupport ?? []);

  const [activeIndex, setActiveIndex] = useState(-1)

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    dispatch(getAllHelpAndSupportByModule(title));
  }, [])
  return (
    <>
      <div className="help-support-view-container">
        <img src={Assets.Icons.back_arrow} className="back-arrow" onClick={() => navigate(-1)} />
        <label className="help-support-view-title">{title}</label>
      </div>

      <div className="help-support-questions-list">

        {
          data.map((it, index) => {
            return (
              <div key={`${index + 1}`} className="help-support-questions-container">
                <div onClick={() => handleToggle(index)} className="question-container">
                  <label className="help-support-question">{it.question}</label>
                  <img src={activeIndex === index ? Assets.Icons.minus : Assets.Icons.plus} className="help-icon" />
                </div>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={activeIndex === index ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <label className="help-support-answer">{it.answer}</label>
                  </motion.div>
                )}

              </div>
            )
          })
        }

      </div>

    </>
  );
};

export default HelpAndSupportView;
