import styles from "./TableInfo.module.scss";
import { Card } from "../../basic/Card";
import { Button } from "../../basic/Button";

const TableInfo = () => {
  return (
    <section className={`${styles["table-info"]} container`}>
      <Card className={styles["table-info-card"]}>
        <div>
          <h1 className={styles["title"]}>¿Ya estás en tu mesa?</h1>
          <p className={styles["description"]}>
            Inicia tu mesa para empezar a pedir
          </p>
        </div>
        <Button className={styles["start-table-button"]} variant="primary" onClick={() => {}}>
          Iniciar mesa
        </Button>
      </Card>
    </section>
  );
};

export default TableInfo;
