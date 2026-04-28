import { components } from "react-select";

const CustomOption = (props) => {
    let isAddNew = props.data.value == "addNew";
    return (
        <components.Option {...props}>
            <div style={{ display: isAddNew ? 'block' : 'flex', alignItems: "center", marginTop: isAddNew ? 10 : 0 }}>
                {!isAddNew && <img
                    src={props.data.icon}
                    className="datasource-image-dropdown"
                />}
                <span style={{

                }}>{props.data.label}</span>
            </div>
        </components.Option>
    );
};

export default CustomOption;