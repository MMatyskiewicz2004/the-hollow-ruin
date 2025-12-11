import { useState } from 'react'
import './App.css'
import TitleScreen from './scenes/TitleScreen'
import Scene01 from './scenes/Scene01'
import Scene02 from './scenes/Scene02'
import WallGallery from './scenes/WallGallery'
import DoorGallery from './scenes/DoorGallery'

function App() {
  const [currentScene, setCurrentScene] = useState("title");

  const goNext = () => {
    if (currentScene === "title") {
      setCurrentScene("scene01");
    } else if (currentScene === "scene01") {
      setCurrentScene("wallGallery");
    } else if (currentScene === "wallGallery") {
      setCurrentScene("doorGallery");
    } else if (currentScene === "doorGallery") {
      setCurrentScene("scene03");
    }
  };

  const goBack = () => {
    if (currentScene === "wallGallery") {
      setCurrentScene("scene01");
    } else if (currentScene === "doorGallery") {
      setCurrentScene("wallGallery");
    }
  };

  return (
    <>
      {currentScene === "title" && <TitleScreen goNext={goNext} />}
      {currentScene === "scene01" && <Scene01 goNext={goNext} />}
      {currentScene === "wallGallery" && <WallGallery goNext={goNext} goBack={goBack} />}
      {currentScene === "doorGallery" && <DoorGallery goNext={goNext} goBack={goBack} />}
    </>
  );
}

export default App;