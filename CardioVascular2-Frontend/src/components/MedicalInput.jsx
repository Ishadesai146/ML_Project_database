import React from 'react';
import './MedicalInput.css';

const MedicalInput = ({
    label,
    id,
    type = 'text',
    value,
    onChange,
    error,
    icon: Icon,
    placeholder,
    min,
    max,
    step,
    unit
}) => {
    return (
        <div className="medical-input-wrapper">
            <label htmlFor={id} className="medical-label">
                {label}
            </label>
            <div className={`medical-input-container ${error ? 'has-error' : ''}`}>
                {Icon && (
                    <div className="input-icon">
                        <Icon size={18} />
                    </div>
                )}
                <input
                    type={type}
                    id={id}
                    name={id}
                    className="medical-input"
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    min={min}
                    max={max}
                    step={step}
                />
                {unit && <span className="input-unit">{unit}</span>}
            </div>
            {error && <span className="error-message">{error}</span>}
        </div>
    );
};

export default MedicalInput;
