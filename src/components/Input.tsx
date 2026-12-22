import React from 'react';

interface InputProps {
  type?: string;
  id: string;
  name?: string;
  label?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  autoComplete?: string;
  className?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({
  type = 'text',
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
  required = false,
  autoComplete,
  className = '',
  error,
}) => {
  const inputStyles = `
    w-full rounded-[4px] border px-3 py-2 text-base
    bg-alabaster text-ink placeholder:text-mist
    focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent
    disabled:opacity-50 disabled:cursor-not-allowed
    ${error ? 'border-ochre' : 'border-line'}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink mb-1">
          {label}
          {required && <span className="text-ochre ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        className={inputStyles}
        aria-required={required}
      />
      {error && (
        <p className="mt-1 text-sm text-ochre" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export { Input };
export default Input;