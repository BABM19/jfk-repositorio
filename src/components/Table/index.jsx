import { useEffect, useRef, useState } from "react";
import styles from "./style.module.css";
import { API_URL } from "../../config";

export const Table = (props) => {
  const {
    rows,
    style,
    setSelected,
    sessionStatus,
    folderName,
    onDone,
    setIsLoading,
  } = props;
  const [openUpload, setOpenUpload] = useState(false);
  const [file, setFile] = useState(null);
  const formData = new FormData();

  const fileInputRef = useRef(null);

  const handleUpload = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/uploadFile.php`, {
        method: "POST",
        body: formData,
      });

      await response
        .json()
        .then((resp) => resp.status && onDone())
        .then(() => setIsLoading(false));

      setOpenUpload(false);
      setFile(null);
    } catch (error) {
      console.error("Error al subir la imagen:", error);
    }
  };

  const handleDelete = async (fileName) => {
    const formData2 = new FormData();
    formData2.append("fileName", fileName);
    formData2.append("folderName", folderName);

    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/deleteFile.php`, {
        method: "POST",
        body: formData2,
      });

      await response
        .json()
        .then((resp) => resp.status && onDone())
        .then(() => setIsLoading(false));
    } catch (error) {
      console.error("Error al subir la imagen:", error);
    }
  };

  useEffect(() => {
    formData.append("image", file);
    formData.append("folderName", folderName);
  }, [file]);

  return (
    <div className={styles.table} style={style}>
      <div className={styles.uploadFile}></div>
      <div className={styles.table__headers}>
        Evidencias
        {sessionStatus && (
          <button
            className={styles.table__plus_button}
            onClick={() => setOpenUpload(!openUpload)}
          >
            {!openUpload ? (
              <i className={`fa-solid fa-circle-plus ${styles.table__plus}`} />
            ) : (
              <i className={`fa-solid fa-circle-minus ${styles.table__plus}`} />
            )}
          </button>
        )}
      </div>
      {openUpload && (
        <div
          style={{
            background: "#ffffff",
            padding: "10px",
            justifyContent: "space-between",
          }}
          className={styles.table__row_content}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <button
              style={{ maxWidth: "90px" }}
              onClick={() => {
                fileInputRef.current.click();
              }}
            >
              Elegir archivo
            </button>
            <span
              style={{ fontSize: "13px", color: "#5555ff", marginTop: "5px" }}
            >
              {file ? file?.name : ""}
            </span>
          </div>
          <input
            type={"file"}
            accept={"image/*,video/*"}
            style={{ display: "none" }}
            ref={fileInputRef}
            onChange={(e) => {
              const selectedFile = e.target.files[0];
              setFile(selectedFile);
            }}
          />
          <button style={{ maxHeight: "20px" }} onClick={() => handleUpload()}>
            Guardar
          </button>
        </div>
      )}
      <div className={styles.table__container}>
        {rows?.map((row, index) => (
          <div key={index} className={styles.table__row_content}>
            <button
              className={styles.table__row}
              onClick={() => setSelected(row)}
            >
              {row.path}
            </button>
            {sessionStatus && (
              <button
                className={styles.button_trash}
                onClick={() => handleDelete(row.path)}
              >
                <i class="fa-solid fa-trash-can" />
              </button>
            )}
          </div>
        )) || (
          <div className={styles.table__row2}>
            No se encontraron resultados...
          </div>
        )}
      </div>
    </div>
  );
};
