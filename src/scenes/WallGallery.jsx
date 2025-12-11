import { useState } from 'react';
import wall01Off from "../assets/wall_01_off.PNG";
import wall01On from "../assets/wall_01_on.PNG";
import wall02Off from "../assets/wall_02_off.PNG";
import wall02On from "../assets/wall_02_on.PNG";
import wall03Off from "../assets/wall_03_off.PNG";
import wall03On from "../assets/wall_03_on.PNG";
import wall04Off from "../assets/wall_04_off.PNG";
import wall04On from "../assets/wall_04_on.PNG";
import wall05Off from "../assets/wall_05_off.PNG";
import wall05On from "../assets/wall_05_on.PNG";
import wallLockedDoor from "../assets/wall_locked_door.PNG";
import floorLockedDoor from "../assets/floor_lockeddoor.PNG";
import tunnel from "../assets/tunnel.PNG";
import lockDoor from "../assets/lock_door.PNG";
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
  wallsContainer: {
    display: "flex",
    width: "600vw",
    height: "100%",
    transition: "transform 0.5s ease-in-out",
    willChange: "transform",
  },
  interactiveRow: {
    position: "absolute",
    bottom: "10%",
    right: "15%",
    display: "flex",
    gap: "30px",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 20,
  },
  interactiveElement: {
    cursor: "pointer",
    transition: "transform 0.2s",
    width: "auto",
    height: "180px",
    objectFit: "contain",
  },
  wallSection: {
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
  backgroundImageBack: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    zIndex: 0,
  },
  backgroundImageMiddle: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    zIndex: 1,
  },
  backgroundImageMiddle2: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    zIndex: 2,
    transition: "transform 0.8s ease-out",
  },
  lockDoorOpen: {
    transform: "translateY(-100%)",
  },
  backgroundImageFront: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    zIndex: 3,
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
  buttonContinue: {
    left: "50%",
    transform: "translateX(-50%)",
    padding: "16px 60px",
    borderRadius: "4px",
    opacity: 0.6,
    bottom: "40px",
  },
  buttonBack: {
    left: "20px",
  },
  buttonDisabled: {
    opacity: 0.3,
    cursor: "not-allowed",
  },
  speechBubble: {
    position: "absolute",
    right: "30px",
    top: "50%",
    transform: "translateY(-50%)",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    padding: "20px 30px",
    borderRadius: "12px",
    border: "2px solid #333",
    maxWidth: "300px",
    zIndex: 15,
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
  },
  speechText: {
    margin: "8px 0",
    fontSize: "16px",
    color: "#333",
    lineHeight: "1.5",
  },
};

function WallGallery({ goNext, goBack }) {
  // Total scenes: 5 walls + 3 door scenes = 8 scenes
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [wallStates, setWallStates] = useState({
    0: false, // wall_01 activated
    1: false, // wall_02 activated
    2: false, // wall_03 activated
    3: false, // wall_04 activated
    4: false, // wall_05 activated
  });
  const [codeSequence, setCodeSequence] = useState([]); // Track the sequence of clicks
  const [isCodeCorrect, setIsCodeCorrect] = useState(false);
  const correctCode = ["triangle", "circle", "drop"];

  const wallMessages = {
    0: "Ancient villagers feared a great demon who brought chaos to the land…",
    1: "One day, a lone golden toad marched into their land, shining with a gentle light.",
    2: "In fierce combat, the toad cut the demon's legs, weakening its evil strength.",
    3: "The demon fled into a sacred ruin. The golden toad pursued it into the dark.",
    4: "The toad used its magic to seal the beast deep inside the cavern. The land was safe again.\n\nNeither the monster nor the toad were ever seen again. The land was safe again.",
  };

  const walls = [
    { off: wall01Off, on: wall01On, id: 0 },
    { off: wall02Off, on: wall02On, id: 1 },
    { off: wall03Off, on: wall03On, id: 2 },
    { off: wall04Off, on: wall04On, id: 3 },
    { off: wall05Off, on: wall05On, id: 4 },
  ];

  const doorScenes = [
    { 
      tunnelImage: tunnel,
      doorImage: wallLockedDoor,
      floorImage: floorLockedDoor,
      lockImage: lockDoor,
      name: "Locked Door" 
    },
  ];

  const totalScenes = walls.length + doorScenes.length; // 6 total (5 walls + 1 door)

  const handleNext = () => {
    // Locked door scene (index 5) can proceed to next scene only if code is correct
    if (currentSceneIndex === walls.length) {
      // At locked door scene, only proceed if code is correct
      if (isCodeCorrect) {
        goNext();
      }
    } else if (currentSceneIndex < walls.length) {
      // For wall scenes, only proceed if current wall is activated
      if (wallStates[currentSceneIndex]) {
        if (currentSceneIndex < walls.length - 1) {
          setCurrentSceneIndex(currentSceneIndex + 1);
        } else {
          // Last wall, go to door scene
          setCurrentSceneIndex(currentSceneIndex + 1);
        }
      }
    } else if (currentSceneIndex < totalScenes - 1) {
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

  const handleWallActivate = (wallId) => {
    setWallStates(prev => ({
      ...prev,
      [wallId]: true,
    }));
  };

  const handleElementClick = (elementName) => {
    if (isCodeCorrect) return; // Code already solved, don't allow more clicks
    
    const newSequence = [...codeSequence, elementName];
    const expectedElement = correctCode[newSequence.length - 1];
    
    if (elementName === expectedElement) {
      // Correct click
      setCodeSequence(newSequence);
      
      // Check if code is complete
      if (newSequence.length === correctCode.length) {
        setIsCodeCorrect(true);
      }
    } else {
      // Wrong click - reset everything
      setCodeSequence([]);
    }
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
      {/* All scenes container with sliding animation */}
      <div 
        style={{
          ...styles.wallsContainer,
          transform: `translateX(${translateX}vw)`,
        }}
      >
        {/* Wall scenes (0-4) */}
        {walls.map((wall, index) => (
          <div key={wall.id} style={styles.wallSection}>
            <img
              src={wallStates[wall.id] ? wall.on : wall.off}
              alt={`Wall ${wall.id + 1}`}
              style={styles.backgroundImage}
            />
            
            {/* Invisible clickable area for each wall (similar to fireplace) */}
            <div
              style={{
                position: "absolute",
                bottom: "10%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "200px",
                height: "150px",
                cursor: "pointer",
                opacity: 0,
                backgroundColor: wallStates[wall.id] ? "#CD5C5C" : "#8B4513",
                zIndex: 2,
              }}
              onClick={() => !wallStates[wall.id] && handleWallActivate(wall.id)}
            />
            
            {/* Speech bubble - appears when wall is activated */}
            {wallStates[wall.id] && currentSceneIndex === wall.id && (
              <div style={styles.speechBubble}>
                <div style={styles.speechText}>
                  {wallMessages[wall.id].split('\n').map((line, idx) => (
                    <div key={idx}>{line}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        
        {/* Door scenes (5-7) */}
        {doorScenes.map((scene, index) => (
          <div key={`door-${index}`} style={styles.wallSection}>
            {/* Tunnel - back layer */}
            <img
              src={scene.tunnelImage}
              alt="Tunnel"
              style={styles.backgroundImageBack}
            />
            {/* Floor image - always visible */}
            <img
              src={scene.floorImage}
              alt="Floor"
              style={styles.backgroundImageMiddle}
            />
            {/* Wall locked door - always visible */}
            <img
              src={scene.doorImage}
              alt={scene.name}
              style={styles.backgroundImageFront}
            />
            {/* Lock door - slides up when code is correct */}
            <img
              src={scene.lockImage}
              alt="Lock"
              style={{
                ...styles.backgroundImageMiddle2,
                ...(isCodeCorrect ? styles.lockDoorOpen : {}),
              }}
            />
            
            {/* Interactive elements row - circle, drop, triangle */}
            <div style={styles.interactiveRow}>
              <img
                src={codeSequence.length >= 2 && codeSequence[1] === "circle" ? circleOn : circleOff}
                alt="Circle"
                style={styles.interactiveElement}
                onClick={() => handleElementClick("circle")}
                onMouseEnter={handleElementHover}
                onMouseLeave={handleElementLeave}
              />
              <img
                src={codeSequence.length >= 3 && codeSequence[2] === "drop" ? dropOn : dropOff}
                alt="Drop"
                style={styles.interactiveElement}
                onClick={() => handleElementClick("drop")}
                onMouseEnter={handleElementHover}
                onMouseLeave={handleElementLeave}
              />
              <img
                src={codeSequence.length >= 1 && codeSequence[0] === "triangle" ? triangleOn : triangleOff}
                alt="Triangle"
                style={styles.interactiveElement}
                onClick={() => handleElementClick("triangle")}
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

      {/* Next button - only show if wall is activated (for walls) or if code is correct (for door) */}
      {((currentSceneIndex < walls.length && wallStates[currentSceneIndex]) || 
        (currentSceneIndex === walls.length && isCodeCorrect) ||
        (currentSceneIndex > walls.length)) && (
        <button
          style={{
            ...styles.button,
            ...(currentSceneIndex === walls.length && isCodeCorrect 
              ? styles.buttonContinue 
              : styles.buttonNext),
            ...(currentSceneIndex < walls.length && !wallStates[currentSceneIndex] 
              ? styles.buttonDisabled 
              : {}),
          }}
          onClick={handleNext}
          onMouseEnter={handleButtonHover}
          onMouseLeave={handleButtonLeave}
          disabled={currentSceneIndex < walls.length && !wallStates[currentSceneIndex]}
        >
          {currentSceneIndex < totalScenes - 1 ? "Next →" : "Continue →"}
        </button>
      )}
    </div>
  );
}

export default WallGallery;

