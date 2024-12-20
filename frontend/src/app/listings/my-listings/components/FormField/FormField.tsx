import React from "react";
import styles from "./FormField.module.css";

interface FormFieldProps {
    field: {
        label: string;
        type: string;
        name: string;
        placeholder?: string;
        options?: string[];
    };
    value: any;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

const FormField: React.FC<FormFieldProps> = ({ field, value, onChange }) => {
    const { label, type, name, placeholder, options } = field;

    return (
        <label className={styles.label}>
            {label}
            {type === "textarea" ? (
                <textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={styles.formInput}
                />
            ) : type === "select" ? (
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={styles.formInput}
                >
                    {options?.map((option) => (
                        <option key={option} value={option}>
                            {option.charAt(0).toUpperCase() + option.slice(1)}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={styles.formInput}
                />
            )}
        </label>
    );
};

export default FormField;