import styles from "./IconButton.module.scss";

interface IconButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
  className?: string;
}

const IconButton = ({ icon, onClick, className= "" }: IconButtonProps) => {
  return (
    <button className={`${styles["icon-button"]} ${className}`} onClick={onClick} type="button">
      {icon}
    </button>
  );
};

export default IconButton;