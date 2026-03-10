import styles from "./HowItWorks.module.scss";
import { QrCode, Utensils, CreditCard } from "lucide-react";

const steps = [
  {
    title: "Escaneá el QR",
    description:
      "Abrí la cámara de tu celular y escaneá el código QR de tu mesa.",
    icon: <QrCode size={24} />,
  },
  {
    title: "Elegí tus platos",
    description:
      "Explorá el menú, mirá fotos y agregá lo que quieras a tu pedido.",
    icon: <Utensils size={24} />,
  },
  {
    title: "Pagá y listo",
    description: "Pagá desde tu celular, dividí la cuenta o pedí por separado.",
    icon: <CreditCard size={24} />,
  },
];

const HowItWorks = () => {
  return (
    <section className={`${styles["how-it-works"]} container`}>
      <h4>Cómo funciona</h4>
      <h2>Pedí en 3 simples pasos</h2>
      <section className={styles["steps-container"]}>
        {steps.map((step, index) => (
          <div className={styles["step"]} key={step.title}>
            <div className={styles["step-icon"]}>{step.icon}</div>
            <span className={styles["step-number"]}>Paso 0{index + 1}</span>
            <h3 className={styles["step-title"]}>{step.title}</h3>
            <p className={styles["step-description"]}>{step.description}</p>
          </div>
        ))}
      </section>
    </section>
  );
};

export default HowItWorks;
