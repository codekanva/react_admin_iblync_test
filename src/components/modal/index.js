import React from "react";
import { Modal } from "react-bootstrap";
import Assets from "../../assets";
import "./styles.scss";

const ModalComponent = ({
  children,
  show,
  label,
  onClickPrimary,
  onClickSecondary,
  isPrimary = false
}) => {
  const toggle = () => {
    if (onClickSecondary) {
      onClickSecondary(!show);
    }
  };

  return (
    <Modal show={show} centered onHide={toggle} className={`modal`}>
      <Modal.Body>
        <div className="modal-header-container">
          <label>{label}</label>
          <img
            alt="modal-close"
            src={Assets.Icons.close_black}
            className="modal-close-icon"
            onClick={toggle}
          />
        </div>
        <hr />
        <div className="modal-children-container">{children}</div>
        <hr />
        <div className="modal-button-container">
          <div className={`modal-yes-container ${isPrimary && 'modal-yes-primary-button'}`} onClick={onClickPrimary}>
            <label className="modal-button-text">Yes</label>
          </div>
          <div className="modal-no-container" onClick={toggle}>
            <label className="modal-button-text">No</label>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ModalComponent;
