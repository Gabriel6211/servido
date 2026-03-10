import styles from "./MainBanner.module.scss";
import { Button } from "../../basic/Button";
import { QrCode, ShoppingCart, Calendar } from "lucide-react";

const MainBanner = () => {
  return (
    <section className={`${styles["main-banner"]} container`}>
      <section className={styles["content"]}>
        <span className={styles["tag"]}>
          <QrCode size={12} className={styles["tag-icon"]} /> Escaneá el QR de
          tu mesa y ordená
        </span>
        <h1 className={styles["title"]}>
          Ordená y pagá{" "}
          <span className={styles["title-highlight"]}>desde tu mesa</span>
        </h1>
        <p className={styles["description"]}>
          Mirá el menú, elegí tus platos y pagá sin esperas. Simple, rápido y
          desde tu celular.
        </p>
        <div className={styles["buttons"]}>
          <Button
            className={styles["menu-button"]}
            variant="primary"
            onClick={() => {}}
            icon={<ShoppingCart size={16} />}
          >
            Ver Menú y ordenar
          </Button>
          <Button
            className={styles["reserve-button"]}
            variant="secondary"
            onClick={() => {}}
            icon={<Calendar size={16} />}
          >
            Reservar mesa
          </Button>
        </div>
      </section>
      <div className={styles["background"]}>
        <div className={styles["background-lines"]} />
        <div className={styles["background-bubbles"]}>
          <div className={styles["background-bubble"]} />
          <div className={styles["background-bubble"]} />
        </div>
      </div>
    </section>
  );
};

export default MainBanner;
