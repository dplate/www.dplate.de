import React from 'react';
import Link from './Link.jsx';
import { cardStyle, pictureStyle } from '../styles/basestyle.js';
import styles from './PageShowcase.module.css';

const PageShowcase = () => {
  return (
    <div>
      <div className={`${cardStyle} ${styles.description}`}>
        <h1>Fotolabor</h1>
        <p>
          Meine besten Bilder veröffentliche ich bei 500px:{' '}
          <a href="https://500px.com/dprogerwilco">https://500px.com/dprogerwilco</a>
          <br />
          Wenn du eines meiner Fotos verwenden willst, dann <Link to="/impressum">kontaktiere mich</Link> zuerst.
        </p>
        <p>Hier findest Du eine kleine Auswahl dieser Fotos:</p>
      </div>

      <a href="https://500px.com/photo/236887527/mullerbahn-by-dirk-plate">
        <img className={pictureStyle} src="/showcase/mullerbahn.webp" alt="Mullerbahn" />
      </a>

      <a href="https://500px.com/photo/96797665/snowy-trees-in-lenzerheide-by-dirk-plate">
        <img
          className={pictureStyle}
          src="/showcase/snowy-trees-in-lenzerheide.webp"
          alt="Snowy trees in Lenzerheide"
        />
      </a>

      <a href="https://500px.com/photo/179194983/silsersee-in-the-autumn-by-dirk-plate">
        <img className={pictureStyle} src="/showcase/silsersee-in-the-autumn.webp" alt="Silsersee in the autumn" />
      </a>

      <a href="https://500px.com/photo/89417783/skiing-above-fog-by-dirk-plate">
        <img className={pictureStyle} src="/showcase/skiing-above-fog.webp" alt="Skiing above fog" />
      </a>

      <a href="https://500px.com/photo/99014841/galzigbahn-by-dirk-plate">
        <img className={pictureStyle} src="/showcase/galzigbahn.webp" alt="Galzigbahn" />
      </a>

      <a href="https://500px.com/photo/138331197/chair-lift-in-winter-storm-by-dirk-plate">
        <img
          className={pictureStyle}
          src="/showcase/chair-lift-in-winter-storm.webp"
          alt="Chair lift in winter storm"
        />
      </a>

      <a href="https://500px.com/photo/89407329/titlis-skiing-by-dirk-plate">
        <img className={pictureStyle} src="/showcase/titlis-skiing.webp" alt="Titlis Skiing" />
      </a>

      <a href="https://500px.com/photo/89903859/spring-in-scherzingen-by-dirk-plate">
        <img className={pictureStyle} src="/showcase/spring-in-scherzingen.webp" alt="Spring in Scherzingen" />
      </a>

      <a href="https://500px.com/photo/89420917/stuben-on-christmas-by-dirk-plate">
        <img className={pictureStyle} src="/showcase/stuben-on-christmas.webp" alt="Stuben on Christmas" />
      </a>
    </div>
  );
};

export default PageShowcase;
