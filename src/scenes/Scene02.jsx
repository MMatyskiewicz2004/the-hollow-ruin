import { useState } from 'react';
import wallOff from "../assets/wall_01_off.PNG";
import wallOn from "../assets/wall_01_on.PNG";
import frogImage from "../assets/frog_puzzle.PNG";
// Fireplace images - add these files to assets when ready:
// import fireplaceOff from "../assets/fireplace_off.PNG";
// import fireplaceOn from "../assets/fireplace_on.PNG";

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
  fireplace: {
    position: "absolute",
    cursor: "pointer",
    zIndex: 2,
    transition: "transform 0.1s, opacity 0.2s",
    opacity: 0.1,
    backgroundColor: "#8B4513",
    border: "3px solid #654321",
    borderRadius: "8px",
    padding: "20px 30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.5)",
  },
  fireplaceActive: {
    backgroundColor: "#CD5C5C",
    borderColor: "#8B0000",
    boxShadow: "0 0 20px rgba(255, 100, 100, 0.8)",
    opacity: 0.1,
  },
  frog: {
    position: "absolute",
    bottom: "-5%",
    left: "180px",
    zIndex: 1,
    width: "auto",
    height: "35%",
    maxHeight: "450px",
    objectFit: "contain",
    objectPosition: "left bottom",
  },
  speechBubble: {
    position: "absolute",
    bottom: "100px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    padding: "20px 30px",
    borderRadius: "12px",
    border: "2px solid #333",
    maxWidth: "600px",
    zIndex: 3,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
  },
  speechText: {
    margin: "8px 0",
    fontSize: "16px",
    color: "#333",
    lineHeight: "1.5",
  },
  button: {
    position: "absolute",
    bottom: "20px",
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
  buttonNext: {
    right: "20px",
  },
  buttonBack: {
    left: "20px",
    bottom: "20px",
  },
};

function Scene02({ goNext, goBack }) {
  const [isFireplaceActivated, setIsFireplaceActivated] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleFireplaceClick = () => {
    if (!isFireplaceActivated) {
      setIsFireplaceActivated(true);
      setHasUnlocked(true);
    }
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
        src={isFireplaceActivated ? wallOn : wallOff} 
        alt="Wall" 
        style={styles.backgroundImage} 
      />
      
      {/* Fireplace - invisible clickable area */}
      <div
        style={{
          ...styles.fireplace,
          ...(isFireplaceActivated ? styles.fireplaceActive : {}),
          bottom: "20%",
          left: "50%",
          transform: `translateX(-50%) ${isHovered && !isFireplaceActivated ? "scale(1.05)" : "scale(1)"}`,
          backgroundColor: isFireplaceActivated ? "#CD5C5C" : "#8B4513",
        }}
        onClick={handleFireplaceClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isFireplaceActivated ? "🔥 Fireplace" : "🕳️ Fireplace"}
      </div>

      {/* Frog image at bottom left */}
      <img 
        src={frogImage} 
        alt="Frog" 
        style={styles.frog}
      />

      {/* Speech bubble - only visible after activation */}
      {isFireplaceActivated && (
        <div style={styles.speechBubble}>
          <div style={styles.speechText}>
            The fireplace crackles to life, revealing hidden secrets.
          </div>
          <div style={styles.speechText}>
            The wall begins to glow with ancient energy.
          </div>
        </div>
      )}

      {/* Back button - only visible if unlocked */}
      {hasUnlocked && goBack && (
        <button
          style={{ ...styles.button, ...styles.buttonBack }}
          onClick={goBack}
          onMouseEnter={handleButtonHover}
          onMouseLeave={handleButtonLeave}
        >
          ← Back
        </button>
      )}

      {/* Next button - only visible after activation */}
      {isFireplaceActivated && (
        <button
          style={{ ...styles.button, ...styles.buttonNext }}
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

export default Scene02;

