import { useEffect, useState } from "react";
import { Table } from "../Table";
import style from "./styles.module.css";

export const Modal = (props) => {
  const { isVisible, onClose, teacherData } = props;
  const [action, setAction] = useState(false);
  const [action2, setAction2] = useState(false);
  const [porcentUp, setPorcentUp] = useState(0);
  const [selected, setSelected] = useState(null);
  const [tchrResourcesList, setTchrResourcesList] = useState([]);
  const [resourceSrc, setResourceSrc] = useState(null);

  const API_URL = "http://localhost/repo";
  const API_LIST = `${API_URL}/getList.php?folder=`;
  const API_RESOURCE = (resource, folder) =>
    `${API_URL}/getResource.php?resourceName=${resource}&folderName=${folder}`;

  const handleMouseMove = (e) => {
    if (action) {
      const { top, height } = e.currentTarget.getBoundingClientRect();
      const y = ((e.clientY - top) / height) * 100;

      setPorcentUp(-10 + (y * 120) / 100);
    }
  };

  const getFolderName = (name) =>
    name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(" ")
      .join("_");

  const getList = (folderName) => {
    const apiUrl = `${API_LIST}/${folderName}`;

    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        const dataList = Object.values(data);
        setTchrResourcesList(
          dataList.map((item) => {
            const extension = item.split(".").pop().toLowerCase();

            let type;
            if (["png", "jpg", "jpeg"].includes(extension)) {
              type = "image";
            } else if (["mp4", "avi", "mov"].includes(extension)) {
              type = "video";
            } else {
              type = "unknown";
            }

            return { path: item, name: "undef", type: type };
          })
        );
      })
      .catch((error) =>
        console.error("Error fetching the list of files:", error)
      );
  };

  const getResource = (data) => {
    if (!data.resource || !data.folder) return;
    const imgUrl = API_RESOURCE(
      encodeURIComponent(data.resource),
      encodeURIComponent(data.folder)
    );

    fetch(imgUrl)
      .then((resp) => {
        if (!resp.ok) {
          throw new Error(`HTTP error! Status: ${resp.status}`);
        }
        return resp.blob();
      })
      .then((blob) => {
        const imageObjectURL = URL.createObjectURL(blob);
        setResourceSrc(imageObjectURL);
      })
      .catch((error) => {
        console.log("Error fetching image:", error);
      });
  };

  useEffect(() => {
    teacherData && getList(getFolderName(teacherData?.name));

    setAction(false);
    setAction2(false);
  }, [teacherData]);

  useEffect(() => {
    teacherData &&
      selected &&
      getResource({
        folder: getFolderName(teacherData?.name),
        resource: selected?.path,
      });
  }, [selected]);

  return (
    <div
      className={`${style.modal} ${isVisible ? style["modal-active"] : ""}`}
      onClick={(e) => {
        if (e.target.classList.contains(style.modal)) {
          onClose();
          setSelected(null);
          setResourceSrc(null);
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
                  <i className="fa-solid fa-user"></i>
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
                rows={tchrResourcesList.length !== 0 ? tchrResourcesList : null}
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
                  src={resourceSrc}
                />
              ) : selected?.type === "video" ? (
                <video
                  className={style.modal__alterVideo}
                  controls={true}
                  src={resourceSrc}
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
          <i className="fa-solid fa-arrow-left-long"></i>
        </button>
        <button
          className={style.modal__close}
          onClick={() => {
            onClose();
            setSelected(null);
            setResourceSrc(null)
          }}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>
    </div>
  );
};
