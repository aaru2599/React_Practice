import { useEffect, useState } from "react";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { SplashScreen } from "@capacitor/splash-screen";
import Todo from "./Components/Todo";
import DebouncingApiCall from "./Components/Debouncing/DebouncApiCall";
import { Counter } from "./Components/Counters/Counter";
import GuessTheNumber from "./Components/RandomeNumberGame/GuessTheNumber";

function App() {




  return (
   
  <div>

     <h1>
    Hello this is the new app
   </h1>
   {/* <div><Todo/></div> */}
   {/* <DebouncingApiCall/> */}
   {/* <Counter/>  */}
  <GuessTheNumber/>
  </div>
  );
}

export default App;
