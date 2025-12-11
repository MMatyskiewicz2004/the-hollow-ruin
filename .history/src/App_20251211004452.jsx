import { useState } from 'react'
import './App.css'
import TitleScreen from './scenes/TitleScreen'
import Scene01 from './scenes/Scene01'
import Scene02 from './scenes/Scene02'
import WallGallery from './scenes/WallGallery'
import TotemRoom from './scenes/TotemRoom'
import Scene03 from './scenes/Scene03'
import Scene04 from './scenes/Scene04'
import Scene05 from './scenes/Scene05'
import Scene06 from './scenes/Scene06'
import EndScene01 from './scenes/EndScene01'
import EndScene02 from './scenes/EndScene02'

function App() {
  const [currentScene, setCurrentScene] = useState("title");

  const goNext = () => {
    if (currentScene === "title") {
      setCurrentScene("scene01");
    } else if (currentScene === "scene01") {
      setCurrentScene("wallGallery");
    } else if (currentScene === "wallGallery") {
      setCurrentScene("totemRoom");
    } else if (currentScene === "totemRoom") {
      setCurrentScene("scene03");
    } else if (currentScene === "scene03") {
      setCurrentScene("scene04");
    } else if (currentScene === "scene04") {
      setCurrentScene("scene05");
    } else if (currentScene === "scene05") {
      setCurrentScene("scene06");
    } else if (currentScene === "scene06") {
      setCurrentScene("endScene01");
    } else if (currentScene === "endScene01") {
      setCurrentScene("endScene02");
    }
  };

  const goBack = () => {
    if (currentScene === "wallGallery") {
      setCurrentScene("scene01");
    }
  };

  return (
    <>
      {currentScene === "title" && <TitleScreen goNext={goNext} />}
      {currentScene === "scene01" && <Scene01 goNext={goNext} />}
      {currentScene === "wallGallery" && <WallGallery goNext={goNext} goBack={goBack} />}
      {currentScene === "totemRoom" && <TotemRoom goNext={goNext} />}
      {currentScene === "scene03" && <Scene03 goNext={goNext} />}
      {currentScene === "scene04" && <Scene04 goNext={goNext} />}
      {currentScene === "scene05" && <Scene05 goNext={goNext} />}
      {currentScene === "scene06" && <Scene06 goNext={goNext} />}
      {currentScene === "endScene01" && <EndScene01 goNext={goNext} />}
      {currentScene === "endScene02" && <EndScene02 />}
    </>
  );
}

export default App;