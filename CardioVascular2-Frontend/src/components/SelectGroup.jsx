import React from 'react';
import './SelectGroup.css';

const SelectGroup = ({ label, id, options, selectedValue, onChange, error, icon: Icon }) => {
    return (
        <div className="select-group-wrapper">
            <label className="medical-label">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {Icon && <Icon size={16} />}
                    {label}
                </div>
            </label>
            <div className="select-options-container">
                {options.map((option) => (
                    <div
                        key={option.value}
                        className={`select-option ${selectedValue === option.value ? 'selected' : ''}`}
                        onClick={() => onChange(id, option.value)}
                    >
                        <div className="option-radio">
                            {selectedValue === option.value && <div className="option-radio-inner" />}
                        </div>
                        <span className="option-label">{option.label}</span>
                    </div>
                ))}
            </div>
            {error && <span className="error-message">{error}</span>}
        </div>
    );
};

export default SelectGroup;
