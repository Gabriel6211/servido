import styles from "./Topbar.module.scss";
import { Button } from "../Button";

const Topbar = () => {
  return (
    <nav className={styles.topbar}>
      <a href="/" className={styles.logo}>
        Servido
      </a>
      <Button
        variant="primary"
        onClick={() => {
          console.log("Ordenar ahora");
        }}
      >
        Ordenar ahora
      </Button>
    </nav>
  );
};

export default Topbar;
