import styles from "./Reviews.module.scss";
import { Card } from "../../basic/Card";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Juan Perez",
    review:
      "Excelente servicio, la comida es deliciosa y la atención es muy buena.",
    rating: 5,
  },
  {
    name: "Pedro Rodriguez",
    review: "Muy lindo el lugar y atención rápida y eficiente.",
    rating: 4,
  },
  {
    name: "Maria Gomez",
    review: "La comida es deliciosa y la atención es muy buena.",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section className={`${styles["reviews"]} container`}>
      <h4>Opiniones</h4>
      <h2>Lo que dicen nuestros clientes</h2>
      <section className={styles["reviews-container"]}>
        {reviews.map((review) => (
          <Card className={styles["review-card"]} key={review.name}>
            <div className={styles["rating-container"]}>
              {Array.from({ length: review.rating }).map((_, index) => (
                <Star
                  key={index}
                  fill="var(--star)"
                  color="var(--star)"
                  size={16}
                />
              ))}
            </div>
            <p className={styles["review"]}>"{review.review}"</p>
            <p className={styles["name"]}>- {review.name}</p>
          </Card>
        ))}
      </section>
    </section>
  );
};

export default Reviews;
