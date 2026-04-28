import { Modal } from "react-bootstrap";
import "./styles.scss";

const CustomModalComponent = ({
    children,
    show,
    onDismiss,
    className = "custom-modal-children-container"
}) => {
    const toggle = () => {
        if (onDismiss) {
            onDismiss(!show);
        }
    };


    return (
        <Modal show={show} centered onHide={toggle} className={`custom-modal`}>
            <Modal.Body>
                <div className={className}>{children}</div>
            </Modal.Body>
        </Modal>
    );
};

export default CustomModalComponent;
