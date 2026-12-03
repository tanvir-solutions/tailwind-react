import { Suspense } from "react";
import "./App.css";
import Nav from "./componant/Nav";
import Prising from "./componant/Prising/Prising";

const prisingPromise = fetch(`${import.meta.env.BASE_URL}Prising.json`).then((res) => 
 res.json()
);

function App() {
  return (
    <>
      <header>
        <Nav />
      </header>

      <main>
        <Suspense fallback={<span className="loading loading-spinner">Loading...</span>}>
          <Prising prisingPromise={prisingPromise} />
        </Suspense>
      </main>
    </>
  );
}

export default App;