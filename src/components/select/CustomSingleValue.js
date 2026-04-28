
import { components } from "react-select";

const CustomSingleValue = (props) => {
    return (
        <components.SingleValue {...props}>
            <div style={{ display: "flex", alignItems: "center" }}>
                {props.data.value !== "addNew" && <img
                    src={props.data.icon}
                    alt=""
                    className="datasource-image-dropdown"
                />}
                <span>{props.data.label}</span>
            </div>
        </components.SingleValue>
    );
};

export default CustomSingleValue