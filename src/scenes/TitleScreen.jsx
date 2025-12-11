import img from "../assets/title_screen.PNG";

const styles = {
  container: {
    width: "100vw",
    height: "100vh",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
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
    position: "relative",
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

function TitleScreen({ goNext }) {
  const handleButtonHover = (e) => {
    e.target.style.backgroundColor = "#5a6578";
  };

  const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = "#4a5568";
  };

  return (
    <div style={styles.container}>
      <img src={img} alt="Title Screen" style={styles.backgroundImage} />
      <button
        style={styles.button}
        onClick={goNext}
        onMouseEnter={handleButtonHover}
        onMouseLeave={handleButtonLeave}
      >
        Start
      </button>
    </div>
  );
}

export default TitleScreen;

