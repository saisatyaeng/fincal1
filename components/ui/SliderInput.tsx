import React from 'react';

interface SliderInputProps {
    label: string;
    id: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    unit?: string;
    onValueChange: (value: number) => void;
}

const SliderInput: React.FC<SliderInputProps> = ({ label, id, value, min, max, step, unit, onValueChange }) => {
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let numValue = e.target.value === '' ? min : parseFloat(e.target.value);
        if (isNaN(numValue)) numValue = min;
        onValueChange(numValue);
    };
    
    const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        let numValue = parseFloat(e.target.value);
        if (isNaN(numValue) || numValue < min) numValue = min;
        if (numValue > max) numValue = max;
        onValueChange(numValue);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <label htmlFor={id} className="font-medium text-gray-900 dark:text-white">
                    {label}
                </label>
                <div className="flex items-center space-x-2">
                    <span className="font-semibold text-brand-primary dark:text-blue-300">{unit}</span>
                    <input
                        type="number"
                        id={`${id}-input`}
                        value={value}
                        min={min}
                        max={max}
                        step={step}
                        onChange={handleInputChange}
                        onBlur={handleInputBlur}
                        className="w-32 px-2 py-1 text-sm font-semibold text-right bg-gray-100 dark:bg-gray-700 dark:text-white rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    />
                </div>
            </div>
            <input
                id={id}
                type="range"
                min={min}
                max={max}
                step={step || 1}
                value={value}
                onChange={(e) => onValueChange(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>{min}{unit}</span>
                <span>{max}{unit}</span>
            </div>
        </div>
    );
};

export default SliderInput;