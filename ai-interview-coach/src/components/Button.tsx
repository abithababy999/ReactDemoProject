import React from 'react';



interface ButtonProps{
    label:string;
    onClick?:()=>void;
    variant?:'primary' | 'secondary' | 'danger';
    disabled?:boolean;
    fullWidth?: boolean;
    type?:'button'|'submit';
}
const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  disabled = false,
  fullWidth = false,
  type = 'button',
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn--${variant} ${fullWidth ? 'btn--full' : ''}`}
    >
      {label}
    </button>
  );
};

export default Button;