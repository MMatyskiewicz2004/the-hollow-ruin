import totemRoomImage from "../assets/totem_room.PNG";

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
  frogButton: {
    position: "absolute",
    top: "40%",
    left: "55%",
    transform: "translateX(-50%)",
    width: "150px",
    height: "150px",
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    zIndex: 2,
  },
};

function TotemRoom({ goNext }) {
  return (
    <div style={styles.container}>
      <img 
        src={totemRoomImage} 
        alt="Totem Room" 
        style={styles.backgroundImage} 
      />
      
      {/* Button over yellow frog */}
      <button
        style={styles.frogButton}
        onClick={goNext}
      />
    </div>
  );
}

export default TotemRoom;

