import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  'aria-label'?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false,
  type = 'button',
  className = '',
  'aria-label': ariaLabel,
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-heading font-medium rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink';

  const variantStyles = {
    primary:
      'bg-ochre text-ink hover:bg-[#B9994F] disabled:opacity-50 disabled:cursor-not-allowed shadow-sm',
    secondary:
      'bg-teal text-alabaster hover:bg-[#1F3F3D] disabled:opacity-50 disabled:cursor-not-allowed shadow-sm',
    outline:
      'border border-ink text-ink bg-transparent hover:bg-ink hover:text-alabaster disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
      'text-ink hover:bg-mist disabled:opacity-50 disabled:cursor-not-allowed',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const classNameCombined = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classNameCombined}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};

export { Button };
export default Button;