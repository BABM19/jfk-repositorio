import { useState } from "react";
import style from "./styles.module.css";

export const Login = (props) => {
  const { isVisible, onClose, onLogin } = props;
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);

  //user: administracion
  //pass: Admon01JFK*

  async function getSecret() {
    const response = await fetch("/bypass");
    const text = await response.text();
    return text;
  }

  async function getHash(text) {
    const buffer = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    return hashHex;
  }

  return (
    <div
      className={`${style.modal} ${isVisible ? style["modal-active"] : ""}`}
      onClick={(e) => {
        if (e.target.classList.contains(style.modal)) {
          onClose();
        }
      }}
    >
      <form className={`${style.modal__content}`}>
        <div className={style.content}>
          <p className={style.text}>Usuario:</p>
          <input
            className={style.input}
            name="user"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            type={"text"}
            required
          />
        </div>
        <div className={style.content}>
          <p className={style.text}>Contraseña:</p>
          <input
            className={style.input}
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={"password"}
            required
          />
        </div>
        {showError && (
          <p className={style.error}>Error: El usuario o la contraseña no coinciden</p>
        )}
        <button
          className={style.login}
          onClick={async (e) => {
            e.preventDefault();
            let pass;
            await getSecret().then((resp) => (pass = resp.replace("\n", "")));

            let hash;
            await getHash(`${userName}${password}`).then(
              (resp) => (hash = resp)
            );

            if (pass === hash) {
              setUserName('')
              setPassword('')
              setShowError(false);
              onLogin()
              onClose();
            } else {
              setShowError(true);
            }
          }}
        >
          Ingresar
        </button>
        <a
          className={style.modal__close}
          onClick={() => {
            onClose();
          }}
        >
          <i className="fa-solid fa-xmark"></i>
        </a>
      </form>
    </div>
  );
};
