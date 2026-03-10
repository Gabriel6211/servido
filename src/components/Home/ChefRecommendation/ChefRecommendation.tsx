import styles from "./ChefRecommendation.module.scss";
import { ChevronRight } from "lucide-react";
import { FoodCard } from "../../basic/FoodCard";
import { Button } from "../../basic/Button";

const plates = [
  {
    image:
      "https://restaurantelacanasta.com/wp-content/uploads/2023/02/paella-marinera.jpg",
    title: "Paella Marinera",
    description: "Una paella con arroz, camarones, mejillones y verduras",
    price: 1500,
    rating: 4.9,
    ratingCount: 123,
    tags: ["Premium", "Mariscos", "Chef Recomienda"],
  },
  {
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/f3/b4/fa/passato-with-spaghetti.jpg?w=600&h=400&s=1",
    title: "Spaghetti con bolognesa",
    description: "Un plato de spaghetti con salsa de tomate y carne",
    price: 1000,
    rating: 4.7,
    ratingCount: 87,
    tags: ["Pastas", "Chef Recomienda"],
  },
];

const ChefRecommendation = () => {
  return (
    <section className={`${styles["chef-recommendation"]} container`}>
      <h4>⭐ Recomendados</h4>
      <div className={styles["title-container"]}>
        <h2 className={styles["title"]}>Lo que el chef recomienda</h2>
        <a className={styles["view-menu-link"]} href="/menu">
          Ver el menú completo <ChevronRight size={16} />
        </a>
      </div>
      <section className={styles["food-cards-container"]}>
        {plates.map((plate) => (
          <FoodCard key={plate.title} plate={plate} />
        ))}
      </section>
      <Button
        className={styles["view-menu-button"]}
        variant="primary"
        onClick={() => {}}
      >
        Ver menú completo <ChevronRight size={16} />
      </Button>
    </section>
  );
};

export default ChefRecommendation;
