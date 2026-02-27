import styles from "./MainBanner.module.scss";

const MainBanner = () => {
  return (
    <div className={styles["main-banner"]}>
      <h3 className={styles["intro"]}>
        La experiencia gastronómica del futuro
      </h3>
      <h1 className={styles["title"]}>Servido</h1>
      <p className={styles["description"]}>
        Escaneá, ordená y pagá desde tu mesa. Sin esperas, sin complicaciones.
      </p>
    </div>
  );
};

export default MainBanner;
