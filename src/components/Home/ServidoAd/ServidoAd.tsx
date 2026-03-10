import styles from "./ServidoAd.module.scss";
import { TabletSmartphone, Zap, PanelsLeftBottom } from "lucide-react";

const benefits = [
  {
    icon: <TabletSmartphone size={24} />,
    title: "Sin apps extras",
    description: "Funciona desde el navegador",
  },
  {
    icon: <Zap size={24} />,
    title: "Setup en minutos",
    description: "Configurá y empezá hoy",
  },
  {
    icon: <PanelsLeftBottom size={24} />,
    title: "Panel completo",
    description: "Analytics, pedidos y reservas",
  },
];

const ServidoAd = () => {
  return (
    <section className={styles["servido-ad"]}>
      <h4>¿Tenés un restaurante?</h4>
      <h2>Digitalizá tu negocio con Servido</h2>
      <section className={styles["benefits-container"]}>
        {benefits.map((benefit) => (
          <div className={styles["benefit"]} key={benefit.title}>
            <span className={styles["benefit-icon"]}>{benefit.icon}</span>
            <div className={styles["benefit-content"]}>
              <h3 className={styles["benefit-title"]}>{benefit.title}</h3>
              <p className={styles["benefit-description"]}>
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </section>
    </section>
  );
};

export default ServidoAd;
