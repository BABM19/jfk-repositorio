import styles from "./styles.module.css";

export const Header = (props) => {
  const { onClick, sessionStatus} = props;
  return (
    <div className={styles.header}>
      <div className={styles.header__content}>
        <img className={styles.header__image} src="/IEJohnFKennedy (1).png" />
        <h1 className={styles.header__title}>
          Investigación en el aula I.E JFK
        </h1>
      </div>
      <button
        onClick={onClick}
        className={styles.login}
        style={
          !sessionStatus ? { background: "#71aa81" } : { background: "#ff5555" }
        }
      >
        {!sessionStatus ? "Ingresar" : "Cerrar sesión"}
      </button>
    </div>
  );
};
