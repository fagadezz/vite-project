import React, { useState } from "react";
import photo from "./assets/hero_img-sm.jpg";
import SoundIcon from "./assets/sound_max_fill.svg";
import CopyIcon from "./assets/Copy.svg";
import TopLeftIcon from "./assets/Horizontal_top_left_main.svg";
import "./App.css";

function App() {
  const [sourceText, setSourceText] = useState("hello world"); // texte original
  const [cartText, setCartText] = useState(""); // texte déplacé dans cart

  // Traduction via API
  const translate = (source, target, txt) => {
    if (!txt) return alert("Please enter text to translate!");
    fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        txt
      )}&langpair=${source}|${target}`
    )
      .then((res) => res.json())
      .then((res) => setCartText(res.responseData.translatedText))
      .catch((err) => console.error("Erreur :", err));
  };

  // Copier texte
  const copyText = (txt) => {
    if (!txt) return alert("No text to copy!");
    navigator.clipboard.writeText(txt);
    alert(`Copied: ${txt}`);
  };

  // Jouer son
  const playSound = (txt) => {
    if (!txt) return alert("No text to play!");
    alert(`Sound: ${txt}`);
  };

  // Déplacer ET traduire le texte vers le cart
  const moveAndTranslate = () => {
    if (!sourceText) return alert("Nothing to move!");
    
    // Ici on traduit de l'anglais vers le français par défaut
    fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        sourceText
      )}&langpair=en|fr`
    )
      .then((res) => res.json())
      .then((res) => setCartText(res.responseData.translatedText))
      .catch((err) => console.error("Erreur :", err));
  };

  return (
    <div className="App">
      <img className="hero" src={photo} alt="hero" />

      <div className="general">
        {/* CARD */}
        <div className="card">
          <div className="langue">
            <p>detecter langue</p>
            {/* Ici on traduit depuis le card (sourceText) */}
            <button onClick={() => translate("en", "fr", sourceText)}>English</button>
            <button onClick={() => translate("en", "en", sourceText)}>French</button>
            <button onClick={() => translate("en", "es", sourceText)}>Spanish</button>
          </div>

          <textarea
            className="papa"
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Enter text here..."
          />

          <div className="butom">  
            <div className="left">
              <img
                className="img3"
                src={SoundIcon}
                alt="sound"
                onClick={() => playSound(cartText)}
              />
              <img
                className="img4"
                src={CopyIcon}
                alt="copy"
                onClick={() => copyText(cartText)}
              />
            </div>
            <div className="blue">
              <button className="bluee" onClick={moveAndTranslate}>
                A_translate
              </button>
            </div>
          </div>
        </div>

        {/* CART */}
        <div className="cart">
          <div className="langue">
            {/* Ici on traduit depuis le cart (cartText) */}
            <button onClick={() => translate("en", "en", sourceText)}>English</button>
            <button onClick={() => translate("en", "fr", sourceText)}>French</button>
            <button onClick={() => translate("en", "es", sourceText)}>Spanish</button>

            <div className="img2">
              <img src={TopLeftIcon} alt="icon" />
            </div>
          </div>

          <textarea
            className="papa"
            value={cartText}
            readOnly
           
          />

          <div className="leftt">
            <img
              className="img3"
              src={SoundIcon}
              alt="sound"
              onClick={() => playSound(cartText)}
            />
            <img
              className="img4"
              src={CopyIcon}
              alt="copy"
              onClick={() => copyText(cartText)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
