import { useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import './styles.scss';
const HeaderInput = ({
    onChangeHeaders
}) => {
    const [headers, setHeaders] = useState([{ key: '', value: '' }]);

    const handleAdd = () => {
        let newHeaders = [...headers, { key: '', value: '' }]
        setHeaders(newHeaders);
        onChangeHeaders(newHeaders)
    };

    const handleRemove = (index) => {
        const newHeaders = headers.filter((_, i) => i !== index);
        setHeaders(newHeaders);
        onChangeHeaders(newHeaders)
    };

    const handleChange = (index, field, value) => {
        const newHeaders = [...headers];
        newHeaders[index][field] = value;
        setHeaders(newHeaders);
    };

    return (
        <div className='header-input-container'>
            <label className='header-title'>Headers</label>
            {headers.map((header, index) => (
                <div key={index} style={{ display: 'flex', marginBottom: 10, gap: 10 }}>
                    <input
                        type="text"
                        placeholder="Key"
                        value={header.key}
                        onChange={(e) => handleChange(index, 'key', e.target.value)}
                        style={{ flex: 1, padding: 8 }}
                        className='header-key'
                    />
                    <input
                        type="text"
                        placeholder="Value"
                        value={header.value}
                        onChange={(e) => handleChange(index, 'value', e.target.value)}
                        style={{ flex: 1, padding: 8 }}
                        className='header-key'
                    />
                    {index === headers.length - 1 ? (
                        <button onClick={handleAdd} style={{ padding: '0 10px' }}>
                            <FaPlus />
                        </button>
                    ) : (
                        <button onClick={() => handleRemove(index)} style={{ padding: '0 10px', color: 'red' }}>
                            <FaTrash />
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
};

export default HeaderInput;
