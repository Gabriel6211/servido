import styles from "./Button.module.scss";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  variant: Variant;
  icon?: React.ReactNode;
}

type Variant = "primary" | "secondary";

const Button = ({
  children,
  onClick,
  className,
  disabled,
  type,
  variant,
  icon,
}: ButtonProps) => {
  return (
    <button
      className={`${styles.button} ${styles[variant as Variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
      {icon && <span className="button__icon">{icon}</span>}
    </button>
  );
};

export default Button;
