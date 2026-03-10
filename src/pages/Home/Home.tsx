import styles from "./Home.module.scss";
import { MainBanner } from "../../components/Home/MainBanner";
import { TableInfo } from "../../components/Home/TableInfo";
import { ChefRecommendation } from "../../components/Home/ChefRecommendation";
import { Promotions } from "../../components/Home/Promotions";
import { HowItWorks } from "../../components/Home/HowItWorks";
import { Reviews } from "../../components/Home/Reviews";
import { ServidoAd } from "../../components/Home/ServidoAd";

function Home() {
  return (
    <div className={styles["home"]}>
      <MainBanner />
      <TableInfo />
      <ChefRecommendation />
      <Promotions />
      <HowItWorks />
      <Reviews />
      <ServidoAd />
    </div>
  );
}

export default Home;
