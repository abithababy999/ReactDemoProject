import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'neutral';
}

const Badge: React.FC<BadgeProps> = ({ label, variant = 'neutral' }) => {
  return (
    <span className={`badge badge--${variant}`}>
      {label}
    </span>
  );
};

export default Badge;