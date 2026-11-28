import { useState } from "react";

import "./App.css";

import Daisynav from "./componant/Daisynav";
import Nav from "./componant/Nav";


function App() {
  return (
    <>
      <header>
      <Nav></Nav>
       <Daisynav></Daisynav>
      </header>
      
    </>
  );
}

export default App;
