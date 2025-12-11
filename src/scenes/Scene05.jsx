import { useState } from 'react';
import sceneOff from "../assets/scene_05_off.PNG";
import sceneOn from "../assets/scene_05_on.PNG";

const styles = {
  container: {
    width: "100vw",
    height: "100vh",
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#000",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    zIndex: 0,
  },
  hammerButton: {
    position: "absolute",
    bottom: "45%",
    right: "22%",
    width: "150px",
    height: "150px",
    backgroundColor: "rgba(255, 165, 0, 0.15)",
    border: "2px solid rgba(255, 165, 0, 0.3)",
    borderRadius: "50%",
    cursor: "pointer",
    zIndex: 10,
  },
  button: {
    position: "absolute",
    bottom: "20px",
    right: "20px",
    zIndex: 1,
    padding: "12px 32px",
    fontSize: "18px",
    fontWeight: "bold",
    backgroundColor: "#4a5568",
    color: "white",
    border: "2px solid #2d3748",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
};

function Scene05({ goNext }) {
  const [isActivated, setIsActivated] = useState(false);

  const handleHammerClick = () => {
    setIsActivated(true);
  };

  const handleButtonHover = (e) => {
    e.target.style.backgroundColor = "#5a6578";
  };

  const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = "#4a5568";
  };

  return (
    <div style={styles.container}>
      <img 
        src={isActivated ? sceneOn : sceneOff} 
        alt="Scene 05" 
        style={styles.backgroundImage} 
      />
      
      {/* Button on hammer head (where red X is) */}
      {!isActivated && (
        <button
          style={styles.hammerButton}
          onClick={handleHammerClick}
        />
      )}

      {/* Next button - only appears after activation */}
      {isActivated && (
        <button
          style={styles.button}
          onClick={goNext}
          onMouseEnter={handleButtonHover}
          onMouseLeave={handleButtonLeave}
        >
          Next →
        </button>
      )}
    </div>
  );
}

export default Scene05;

