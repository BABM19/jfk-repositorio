import styles from "./styles.module.css";

export const Header = () => {
  return (
    <div className={styles.header}>
      <div className={styles.header__content}>
        <img className={styles.header__image} src="/IEJohnFKennedy (1).png" />
        <h1 className={styles.header__title}>
          Investigación en el aula I.E JFK
        </h1>
      </div>
    </div>
  );
};
