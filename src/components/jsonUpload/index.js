import { useRef, useState } from "react";
import Images from "../../assets";
import "./styles.scss";

const JsonUpload = ({
    onChange,
    formError,
    messages,
    name,
    setJsonData,
    jsonData,
    disabled
}) => {
    const [error, setError] = useState("");

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        setError("");
        setJsonData(null);

        if (!file) return;

        if (
            file.type !== "application/json" &&
            !file.name.endsWith(".json")
        ) {
            setError("Please upload a valid JSON file.");
            return;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const parsedData = JSON.parse(e.target.result);

                if (parsedData?.project_id) {
                    setJsonData(parsedData);
                    onChange(JSON.stringify(parsedData))
                } else {
                    setError("The Service Account requires Project-id.");
                }


            } catch {
                setError("Invalid JSON format.");
            }
        };

        reader.readAsText(file);
    };

    const hasError = formError !== undefined;

    const inputRef = useRef()

    return (
        <div>
            {/* Hidden Input */}
            <input
                type="file"
                ref={inputRef}
                accept=".json,application/json"
                onChange={handleFileUpload}
                disabled={disabled}
                style={{ display: "none" }}
            />

            <label className="textarea-label">File:</label>

            <div
                className={` ${disabled && 'disabled-field'}`}
                onClick={() => inputRef.current.click()}>

                <label
                    className={`json-container ${hasError && `error-field`}`}

                    style={{
                        cursor: disabled ? "not-allowed" : "pointer",
                        display: "inline-flex",
                        background: disabled ? "#f9f9f9" : "white",
                        alignItems: "center",
                        gap: "8px"
                    }}
                >
                    <img
                        src={Images.Icons.upload}
                        alt="upload"
                        width={24}
                        height={24}
                    />
                    <span>Upload</span>
                </label>
            </div>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {jsonData && (
                <pre style={{ background: "#f4f4f4", padding: "10px", marginTop: 10, borderRadius: 5 }}>
                    {JSON.stringify(jsonData, null, 2)}
                </pre>
            )}
        </div>
    );
};

export default JsonUpload;
