import { useEffect, useState } from "react";
import { Table } from "../Table";
import style from "./styles.module.css";

export const Modal = (props) => {
  const { isVisible, onClose, teacherData } = props;
  const [action, setAction] = useState(false);
  const [action2, setAction2] = useState(false);
  const [porcentUp, setPorcentUp] = useState(0);
  const [selected, setSelected] = useState(null);

  const handleMouseMove = (e) => {
    if (action) {
      const { top, height } = e.currentTarget.getBoundingClientRect();
      const y = ((e.clientY - top) / height) * 100;

      setPorcentUp(-10 + (y * 120) / 100);
    }
  };

  useEffect(() => {
    setAction(false);
    setAction2(false);
  }, [teacherData]);

  return (
    <div
      className={`${style.modal} ${isVisible ? style["modal-active"] : ""}`}
      onClick={(e) => {
        if (e.target.classList.contains(style.modal)) {
          onClose();
          setSelected(null);
        }
      }}
    >
      <div
        className={`${style.modal__content} ${
          action ? style.modal__contentFull : ""
        }`}
        style={
          !!selected
            ? selected?.type === "image"
              ? { maxHeight: "1280px", maxWidth: "720px" }
              : selected?.type === "video"
              ? // ? { maxWidth: "1280px", maxHeight: "720px" }
                {}
              : {}
            : {}
        }
      >
        {!action ? (
          <>
            <div
              className={style.modal__teacherImage}
              style={{ background: `${teacherData?.backgroundColor}99` }}
            >
              {teacherData?.imgPath ? (
                <img src={`/teachers-photos/${teacherData?.imgPath}`} />
              ) : (
                <div className={style.modal__user}>
                  <i class="fa-solid fa-user"></i>
                </div>
              )}
            </div>
            <div className={style.modal__teacherInfo}>
              <p className={style.modal__text}>
                <strong>Nombre:</strong> {teacherData?.name}
              </p>
              <p className={style.modal__text}>
                <strong>Institución:</strong> I.E. Jhon F. Kennedy
              </p>
              <Table
                rows={teacherData?.files}
                setSelected={(selected) => {
                  setSelected(selected);
                  setAction(true);
                }}
              />
            </div>
          </>
        ) : (
          <div className={style.modal__alterContent}>
            <div className={style.modal__alterImageCont}>
              {!!selected && selected?.type === "image" ? (
                <img
                  onClick={() => setAction2(!action2)}
                  onMouseMove={handleMouseMove}
                  className={style.modal__alterImage}
                  style={{
                    objectFit: action2 ? "cover" : "contain",
                    objectPosition: `50% ${porcentUp}%`,
                  }}
                  src={`/teacher-files/${selected.path}`}
                />
              ) : selected?.type === "video" ? (
                <video
                  className={style.modal__alterVideo}
                  controls={true}
                  src={`/teacher-files/${selected.path}`}
                />
              ) : (
                ""
              )}
            </div>
          </div>
        )}
        <button
          className={style.modal__back}
          style={!selected ? { visibility: "hidden", display: "none" } : {}}
          onClick={() => {
            setAction(false);
            setSelected(null);
          }}
        >
          <i class="fa-solid fa-arrow-left-long"></i>
        </button>
        <button
          className={style.modal__close}
          onClick={() => {
            onClose();
            setSelected(null);
          }}
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    </div>
  );
};
