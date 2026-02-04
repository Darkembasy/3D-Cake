import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import Cake from "./components/Cake.jsx";
import "./App.css";

const FONTS = {
  Classic: "https://fonts.gstatic.com/s/roboto/v20/KFOmCnqEu92Fr1Mu4mxP.ttf",
  Script: "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/greatvibes/GreatVibes-Regular.ttf",
  Bubbly: "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/fredokaone/FredokaOne-Regular.ttf",
  Elegant: "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/playfairdisplay/PlayfairDisplay-Regular.ttf"
};

const FLAVORS = {
  "Choco moist": { color: "#2D1B13", stand: "#FFD700" },
  "Vanilla Chiffon": { color: "#FFF9E3", stand: "#C0C0C0" },
  "Ube Chiffon w/ leche flan": { color: "#603F83", stand: "#FFFFFF" },
};

function App() {
  const [color, setColor] = useState(FLAVORS["Vanilla Chiffon"].color);
  const [standColor, setStandColor] = useState(FLAVORS["Vanilla Chiffon"].stand);
  const [tiers, setTiers] = useState(1);
  const [cakeName, setCakeName] = useState("Happy Birthday");
  const [nameColor, setNameColor] = useState("#FFFFFF");
  const [isLocked, setIsLocked] = useState(false);
  const [fontSize, setFontSize] = useState(0.4);
  const [fontStyle, setFontStyle] = useState(FONTS.Classic);
  const [shape, setShape] = useState("round");
  const [hasCandles, setHasCandles] = useState(false);

  const applyFlavor = (flavorKey) => {
    const f = FLAVORS[flavorKey];
    if (f) {
      setColor(f.color);
      setStandColor(f.stand);
    }
  };

  return (
    <div className="container">
      <div className="ui-layer">
        <h1 className="title">Cake Customizer</h1>
        <div className="controls">
          
          <div className="control-group">
            <label>Flavor:</label>
            <div className="flavor-grid">
              {Object.keys(FLAVORS).map((key) => (
                <button 
                  key={key} 
                  /* This line checks if the current color matches the flavor to highlight it */
                  className={color === FLAVORS[key].color ? "active" : ""} 
                  onClick={() => applyFlavor(key)}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>Cake Shape:</label>
            <button onClick={() => setShape("round")}>Round</button>
            <button onClick={() => setShape("rect")}>Rectangular</button>
          </div>

          <div className="control-group">
            <label>Decorations:</label>
            <button onClick={() => setHasCandles(!hasCandles)} className={hasCandles ? "active" : ""}>
              {hasCandles ? "🕯️ Remove Candles" : "🕯️ Add Candles"}
            </button>
          </div>

          <div className="control-group">
            <label>Text Size: {fontSize}</label>
            <input type="range" min="0.1" max="1.0" step="0.1" value={fontSize} onChange={(e) => setFontSize(parseFloat(e.target.value))} />
          </div>

          <div className="control-group">
            <label>Name Color:</label>
            <input type="color" value={nameColor} onChange={(e) => setNameColor(e.target.value)} />
            <button onClick={() => setIsLocked(!isLocked)} style={{marginTop: '5px'}}>
              {isLocked ? "🔓 Unlock Position" : "🔒 Lock Position"}
            </button>
          </div>

          <div className="control-group">
            <label>Cake Message:</label>
            <textarea rows="2" value={cakeName} onChange={(e) => setCakeName(e.target.value)} style={{width: '100%'}} />
          </div>

          <div className="control-group">
            <label>Font Style:</label>
            <select value={fontStyle} onChange={(e) => setFontStyle(e.target.value)}>
              {Object.entries(FONTS).map(([name, url]) => (
                <option key={name} value={url}>{name}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>Custom Frosting Color:</label>
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
            <label style={{marginTop: '10px'}}>Tiers: {tiers}</label>
            <input type="range" min="1" max="3" step="1" value={tiers} onChange={(e) => setTiers(parseInt(e.target.value))} />
          </div>
        </div>
      </div>

      <div className="canvas-layer">
        <Canvas camera={{ position: [0, 5, 10], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <Suspense fallback={null}>
            <Cake 
              customColor={color} tiers={tiers} 
              standColor={standColor} cakeName={cakeName}
              nameColor={nameColor} isLocked={isLocked} fontSize={fontSize}
              fontStyle={fontStyle} shape={shape} hasCandles={hasCandles}
            />
            <ContactShadows position={[0, -1.01, 0]} opacity={0.5} scale={20} blur={2.5} far={4} />
            <Environment preset="city" />
          </Suspense>
          <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
        </Canvas>
      </div>
    </div>
  );
}

export default App;