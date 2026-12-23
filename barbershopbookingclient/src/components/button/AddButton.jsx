import { Button } from "primereact/button";
import styles from "@/assets/styles/buttons/AddButton.module.css";

function AddButton({ onClick, ref, label }) {
  return (
    <Button
      label={label}
      icon="pi pi-plus"
      onClick={onClick}
      ref={ref}
      className={styles.addButton}
    />
  );
}
export default AddButton;
