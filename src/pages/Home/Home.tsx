import styles from "./Home.module.scss";
import { MainBanner } from "../../components/Home/MainBanner";

function Home() {
  return (
    <div className={styles["home"]}>
      <MainBanner />
    </div>
  );
}

export default Home;
