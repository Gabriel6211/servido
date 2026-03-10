import styles from "./Topbar.module.scss";
import { IconButton } from "../IconButton";
import { ShoppingCart, Sun, Moon } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../ThemeProvider/ThemeContext";

const Topbar = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <nav className={styles.topbar}>
      <a href="/" className={styles.logo}>
        Servido
      </a>
      <div className={styles.buttons}>
        <IconButton
          className={styles["theme-button"]}
          icon={theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        />
        <IconButton
          className={styles["cart-button"]}
          icon={<ShoppingCart size={20} />}
          onClick={() => {
            console.log("Ordenar ahora");
          }}
        />
      </div>
    </nav>
  );
};

export default Topbar;
