import styles from "./Header.module.scss";

import logoIsrameve from "../../assets/icons/logo-isrameve.svg";
import burguerMenu from "../../assets/icons/burguer-menu.svg";
import profilePhoto from "../../assets/imgs/profile-photo.png";
import profilePhotoElipse from "../../assets/icons/profile-photo-elipse.svg";

const header = () => {
  return (
    <header>
      <nav>
        <img
          className={styles["nav__logo"]}
          src={logoIsrameve}
          alt="logo del sitio web"
        />
        <img
          src={burguerMenu}
          alt="Elemento desplegable para mostrar el menú del sitio"
        />
      </nav>

      <div className={styles["header__profile-presentation-container"]}>
        <div className={styles["header__name-cta"]}>
          <h1>
            Hola, <br />
            soy Israel
          </h1>
          <a href="">Contáctame</a>
        </div>

        <div className={styles["header__profile-photo-container"]}>
          <img
            className={styles["header__profile-photo"]}
            src={profilePhoto}
            alt="Foto de presentación de Israel Medina Arroyave"
          />
          <img
            className={styles["header__profile-photo--elipse"]}
            src={profilePhotoElipse}
            alt=""
          />
        </div>
      </div>
    </header>
  );
};

export default header;
