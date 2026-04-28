import { Modal } from "react-bootstrap";
import "./styles.scss";

const FullScreenModal = ({
    children,
    show,
    onDismiss,
}) => {
    const toggle = () => {
        if (onDismiss) {
            onDismiss(!show);
        }
    };

    return (
        <Modal show={show} centered onHide={toggle} className={`full-screen-modal`}>
            <Modal.Body>
                <div className="full-screen-modal-children-container">{children}</div>
            </Modal.Body>
        </Modal>
    );
};

export default FullScreenModal;
