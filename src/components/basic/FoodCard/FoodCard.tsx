import styles from "./FoodCard.module.scss";
import { Card } from "../Card";
import { Star } from "lucide-react";

interface FoodCardProps {
  plate: {
    image: string;
    title: string;
    description: string;
    price: number;
    rating: number;
    ratingCount: number;
    promotion?: string;
    tags: string[];
  };
}

const FoodCard = ({ plate }: FoodCardProps) => {
  const tags = plate.tags.slice(0, 2);
  const remainingTags = plate.tags.length - tags.length;
  if (remainingTags > 0) {
    tags.push(`+${remainingTags}`);
  }

  return (
    <Card className={styles["food-card"]}>
      <div className={styles["card-image-container"]}>
        <img className={styles["image"]} src={plate.image} alt={plate.title} />
        {plate.promotion && (
          <span className={styles["promotion-tag"]}>🎉 {plate.promotion}</span>
        )}
      </div>
      <section className={styles["content"]}>
        <div className={styles["title-and-price"]}>
          <h3 className={styles["title"]}>{plate.title}</h3>
          <span className={styles["price"]}>${plate.price}</span>
        </div>
        <p className={styles["description"]}>{plate.description}</p>
        <div className={styles["rating-and-tags"]}>
          <div className={styles["rating-container"]}>
            <span className={styles["rating"]}>
              <Star fill="var(--star)" color="var(--star)" size={16} />
              {plate.rating}
            </span>
            <span className={styles["rating-count"]}>
              {" "}
              ({plate.ratingCount})
            </span>
          </div>
          <div className={styles["tags-container"]}>
            {tags.map((tag) => (
              <span key={tag} className={styles["tag"]}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Card>
  );
};

export default FoodCard;
