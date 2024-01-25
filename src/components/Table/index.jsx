import styles from "./style.module.css";

export const Table = (props) => {
  const { rows, style, setSelected } = props;
  return (
    <div className={styles.table} style={style}>
      <div className={styles.table__headers}>Evidencias</div>
      {rows?.map((row) => (
        <button className={styles.table__row} onClick={() => setSelected(row)}>
          {row.path}
        </button>
      )) || (
        <div className={styles.table__row}>No se encontraron resultados...</div>
      )}
    </div>
  );
};
