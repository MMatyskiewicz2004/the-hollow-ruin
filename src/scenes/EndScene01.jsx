import endSceneImage from "../assets/end_scene_01.PNG";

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

function EndScene01({ goNext }) {
  const handleButtonHover = (e) => {
    e.target.style.backgroundColor = "#5a6578";
  };

  const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = "#4a5568";
  };

  return (
    <div style={styles.container}>
      <img 
        src={endSceneImage} 
        alt="End Scene 01" 
        style={styles.backgroundImage} 
      />
      <button
        style={styles.button}
        onClick={goNext}
        onMouseEnter={handleButtonHover}
        onMouseLeave={handleButtonLeave}
      >
        Next →
      </button>
    </div>
  );
}

export default EndScene01;

