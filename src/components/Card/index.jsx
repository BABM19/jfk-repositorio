import { useState } from "react";
import style from "./styles.module.css";

export const Card = (props) => {
  const { image, backgroundColor, name, isIcon, onClick, enable } = props;
  const [isIn, setIsIn] = useState(false);

  return (
    <button
      onMouseEnter={() => setIsIn(true)}
      onMouseLeave={() => setIsIn(false)}
      style={{ background: !isIn ? "transparent" : backgroundColor }}
      className={style.card}
      disabled={!enable}
      onClick={onClick}
    >
      <div
        style={{ background: isIn ? "transparent" : backgroundColor }}
        className={style.card__background_color}
      />
      {image ? (
        <img
          className={style.card__image}
          style={!isIcon ? {} : { maxWidth: "250px" }}
          src={image}
        />
      ) : (
        <div className={style.card__user}>
          <i className="fa-solid fa-user"></i>
        </div>
      )}
      <p className={style.card__name}>{name}</p>
    </button>
  );
};
