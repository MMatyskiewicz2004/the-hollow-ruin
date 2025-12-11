import { useState } from 'react';
import lockedDoor from "../assets/lockeddoor.PNG";
import wallLockedDoor from "../assets/wall_locked_door.PNG";
import tunnel from "../assets/tunnel.PNG";
import triangleOff from "../assets/triangle_off.PNG";
import triangleOn from "../assets/triangle_on.PNG";
import circleOff from "../assets/circle_off.PNG";
import circleOn from "../assets/circle_on.PNG";
import dropOff from "../assets/drop_off.PNG";
import dropOn from "../assets/drop_on.PNG";
import frogImage from "../assets/frog_puzzle.PNG";

const styles = {
  container: {
    width: "100vw",
    height: "100vh",
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#000",
  },
  scenesContainer: {
    display: "flex",
    width: "300vw",
    height: "100%",
    transition: "transform 0.5s ease-in-out",
    willChange: "transform",
  },
  sceneSection: {
    width: "100vw",
    height: "100vh",
    position: "relative",
    flexShrink: 0,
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
  interactiveRow: {
    position: "absolute",
    bottom: "25%",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "40px",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  interactiveElement: {
    cursor: "pointer",
    transition: "transform 0.2s, opacity 0.2s",
    width: "auto",
    height: "120px",
    objectFit: "contain",
  },
  frog: {
    position: "fixed",
    bottom: "-5%",
    left: "180px",
    zIndex: 10,
    width: "auto",
    height: "35%",
    maxHeight: "450px",
    objectFit: "contain",
    objectPosition: "left bottom",
    pointerEvents: "none",
  },
  button: {
    position: "fixed",
    bottom: "20px",
    zIndex: 10,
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
  buttonNext: {
    right: "20px",
  },
  buttonBack: {
    left: "20px",
  },
  buttonDisabled: {
    opacity: 0.3,
    cursor: "not-allowed",
  },
};

function DoorGallery({ goNext, goBack }) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0); // 0 = locked_door, 1 = wall_locked_door, 2 = tunnel
  const [elementStates, setElementStates] = useState({
    triangle: false,
    circle: false,
    drop: false,
  });

  const scenes = [
    { image: lockedDoor, name: "Locked Door" },
    { image: wallLockedDoor, name: "Wall Locked Door" },
    { image: tunnel, name: "Tunnel" },
  ];

  const handleNext = () => {
    if (currentSceneIndex < scenes.length - 1) {
      setCurrentSceneIndex(currentSceneIndex + 1);
    } else {
      // Last scene, go to next scene
      goNext();
    }
  };

  const handleBack = () => {
    if (currentSceneIndex > 0) {
      setCurrentSceneIndex(currentSceneIndex - 1);
    } else {
      // First scene, go back to previous scene
      goBack();
    }
  };

  const handleElementClick = (elementName) => {
    setElementStates(prev => ({
      ...prev,
      [elementName]: !prev[elementName],
    }));
  };

  const handleButtonHover = (e) => {
    if (!e.target.disabled) {
      e.target.style.backgroundColor = "#5a6578";
    }
  };

  const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = "#4a5568";
  };

  const handleElementHover = (e) => {
    e.target.style.transform = "scale(1.1)";
  };

  const handleElementLeave = (e) => {
    e.target.style.transform = "scale(1)";
  };

  const translateX = -currentSceneIndex * 100;

  return (
    <div style={styles.container}>
      {/* Scenes container with sliding animation */}
      <div 
        style={{
          ...styles.scenesContainer,
          transform: `translateX(${translateX}vw)`,
        }}
      >
        {scenes.map((scene, index) => (
          <div key={index} style={styles.sceneSection}>
            <img
              src={scene.image}
              alt={scene.name}
              style={styles.backgroundImage}
            />
            
            {/* Interactive elements row - triangle, circle, drop */}
            <div style={styles.interactiveRow}>
              <img
                src={elementStates.triangle ? triangleOn : triangleOff}
                alt="Triangle"
                style={styles.interactiveElement}
                onClick={() => handleElementClick("triangle")}
                onMouseEnter={handleElementHover}
                onMouseLeave={handleElementLeave}
              />
              <img
                src={elementStates.circle ? circleOn : circleOff}
                alt="Circle"
                style={styles.interactiveElement}
                onClick={() => handleElementClick("circle")}
                onMouseEnter={handleElementHover}
                onMouseLeave={handleElementLeave}
              />
              <img
                src={elementStates.drop ? dropOn : dropOff}
                alt="Drop"
                style={styles.interactiveElement}
                onClick={() => handleElementClick("drop")}
                onMouseEnter={handleElementHover}
                onMouseLeave={handleElementLeave}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Frog - fixed position, stays on screen */}
      <img 
        src={frogImage} 
        alt="Frog" 
        style={styles.frog}
      />

      {/* Navigation buttons */}
      <button
        style={{
          ...styles.button,
          ...styles.buttonBack,
          ...(currentSceneIndex === 0 ? styles.buttonDisabled : {}),
        }}
        onClick={handleBack}
        onMouseEnter={handleButtonHover}
        onMouseLeave={handleButtonLeave}
        disabled={currentSceneIndex === 0}
      >
        ← Back
      </button>

      <button
        style={{
          ...styles.button,
          ...styles.buttonNext,
        }}
        onClick={handleNext}
        onMouseEnter={handleButtonHover}
        onMouseLeave={handleButtonLeave}
      >
        {currentSceneIndex < scenes.length - 1 ? "Next →" : "Continue →"}
      </button>
    </div>
  );
}

export default DoorGallery;

