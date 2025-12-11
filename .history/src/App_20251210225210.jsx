import { useState } from 'react'
import './App.css'
import TitleScreen from './scenes/TitleScreen'
import Scene01 from './scenes/Scene01'
import Scene02 from './scenes/Scene02'
import WallGallery from './scenes/WallGallery'

function App() {
  const [currentScene, setCurrentScene] = useState("title");

  const goNext = () => {
    if (currentScene === "title") {
      setCurrentScene("scene01");
    } else if (currentScene === "scene01") {
      setCurrentScene("scene02");
    } else if (currentScene === "scene02") {
      setCurrentScene("wallGallery");
    } else if (currentScene === "wallGallery") {
      setCurrentScene("scene03");
    }
  };

  const goBack = () => {
    if (currentScene === "scene02") {
      setCurrentScene("scene01");
    } else if (currentScene === "wallGallery") {
      setCurrentScene("scene02");
    }
  };

  return (
    <>
      {currentScene === "title" && <TitleScreen goNext={goNext} />}
      {currentScene === "scene01" && <Scene01 goNext={goNext} />}
      {currentScene === "scene02" && <Scene02 goNext={goNext} goBack={goBack} />}
      {currentScene === "wallGallery" && <WallGallery goNext={goNext} goBack={goBack} />}
    </>
  );
}

export default App;