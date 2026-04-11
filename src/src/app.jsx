import { useEffect, useState } from "react";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { SplashScreen } from "@capacitor/splash-screen";
import Todo from "./Components/Todo";
import DebouncingApiCall from "./Components/Debouncing/DebouncApiCall";
import { Counter } from "./Components/Counters/Counter";
import GuessTheNumber from "./Components/RandomeNumberGame/GuessTheNumber";
import InputFocus from "./Components/RandomeNumberGame/InputSelector";
import CommentApp from "./Components/CommentSection/CommentSection";
import { AdvTodo } from "./Components/AdvTodo";
import Modal from "./Components/Modal";
import AutoComplete from "./Components/AutoComplete/AutoComplete";
import Pagination from "./Components/Pagination/Pagination";
import OTPComponent from "./Components/OTPComponent/OTPComponent";

function App() {
  return (
    <div>
      <h1>Hello this is the new app</h1>
      {/* <div><Todo/></div> */}

      {/* <DebouncingApiCall/> */}
      {/* <Counter/>  */}
      {/* <InputFocus /> */}
      {/* <CommentApp/> */}
      {/* <AdvTodo /> */}
    {/* <div style={{display:"flex" , alignContent:"center", alignItems:"flex-start", width:"auto"}}>  <AutoComplete/></div> */}
    <OTPComponent/>
    </div>
  );
}

export default App;
