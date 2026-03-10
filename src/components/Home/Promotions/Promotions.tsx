import { FoodCard } from "../../basic/FoodCard";
import styles from "./Promotions.module.scss";

const promotions = [
  {
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/05/Pizza_Muzzarella_Uruguay.jpg",
    title: "Pizza Muzzarella",
    description: "Una pizza con queso muzzarella y tomate",
    price: 500,
    rating: 4.2,
    ratingCount: 45,
    promotion: "20% de descuento",
    tags: ["Vegetariano", "Oferta"],
  },
  {
    image:
      "https://thumbs.dreamstime.com/b/postre-del-caf%C3%A9-express-tiramisu-en-un-mantel-blanco-de-la-placa-grande-rematado-con-menta-y-fresa-106982017.jpg",
    title: "Tiramisú",
    description: "Un tiramisú con café y chocolate",
    price: 250,
    rating: 4.1,
    ratingCount: 32,
    promotion: "2x1 los jueves",
    tags: ["Postres", "Oferta"],
  },
];

const Promotions = () => {
  return (
    <section className={`${styles["promotions"]} container`}>
      <h4>🔥 Ofertas</h4>
      <h2>Promociones activas</h2>
      <section className={styles["promotions-container"]}>
        {promotions.map((promotion) => (
          <FoodCard key={promotion.title} plate={promotion} />
        ))}
      </section>
    </section>
  );
};

export default Promotions;
