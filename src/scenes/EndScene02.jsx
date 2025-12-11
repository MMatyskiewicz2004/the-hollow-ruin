import endSceneImage from "../assets/end_scene_02.PNG";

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
  endText: {
    position: "absolute",
    top: "70%",
    left: "50%",
    transform: "translateX(-50%)",
    fontSize: "48px",
    fontWeight: "bold",
    color: "#fff",
    zIndex: 10,
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
  },
};

function EndScene02() {
  return (
    <div style={styles.container}>
      <img 
        src={endSceneImage} 
        alt="End Scene 02" 
        style={styles.backgroundImage} 
      />
      <div style={styles.endText}>The End</div>
    </div>
  );
}

export default EndScene02;

