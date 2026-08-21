import './Button.css';

export default function Button({ children, variant = 'secondary', className = '', ...props }) {
  return (
    <button className={`btn btn--${variant} tap-scale ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
