
const CsvView = ({ data }) => {
    if (!data || typeof data !== "object") return null;

    // Extract dynamic inner object (assumes only one top-level key)
    const [dynamicKey] = Object.keys(data);
    const innerObject = data[dynamicKey];

    if (!innerObject || typeof innerObject !== "object") return null;

    const headers = Object.keys(innerObject);
    const values = Object.values(innerObject);

    return (
        <div>
            <h3 style={styles.tableName}>{dynamicKey}</h3>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
                <thead>
                    <tr>
                        {headers.map((header, idx) => (
                            <th key={idx} style={styles.cell}>{header}</th>
                        ))}
                    </tr>
                </thead>
                {/* <tbody>
                    <tr>
                        {values.map((val, idx) => (
                            <td key={idx} style={styles.cell}>{String(val)}</td>
                        ))}
                    </tr>
                </tbody> */}
            </table>
        </div>
    );
};

const styles = {
    tableName: {
        fontFamily: 'Gilroy-Bold',
        marginTop: "30px",
        marginBottom: "20px"
    },
    cell: {
        border: "1px solid #ccc",
        padding: "8px",
        textAlign: "left",
        fontFamily: 'Gilroy'
    },
};

export default CsvView;
