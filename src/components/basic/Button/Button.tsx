import styles from "./Button.module.scss";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  variant: Variant;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

type Variant = "primary" | "secondary";

const Button = ({
  children,
  onClick,
  className = "",
  disabled,
  type = "button",
  variant,
  icon,
  iconPosition = "left",
}: ButtonProps) => {
  return (
    <button
      className={`${styles.button} ${styles[variant as Variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {iconPosition === "left" && icon && (
        <span className={styles["button-icon"]}>{icon}</span>
      )}
      {children}
      {iconPosition === "right" && icon && (
        <span className={styles["button-icon"]}>{icon}</span>
      )}
    </button>
  );
};

export default Button;
