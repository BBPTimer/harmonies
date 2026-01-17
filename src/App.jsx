import { Icon, IconButton } from "@mui/material";
import { useState } from "react";
import "./App.css";
import Scoresheet from "./components/Scoresheet";

function App() {
  const [winner, setWinner] = useState(localStorage.getItem("winner") || "");

  const updateWinner = (name) => {
    setWinner(name);
    localStorage.setItem("winner", name);
  };

  return (
    <>
      <div className="flex">
        <Scoresheet
          name={"Heidi"}
          winner={winner}
          updateWinner={updateWinner}
        />
        <Scoresheet name={"Greg"} winner={winner} updateWinner={updateWinner} />
      </div>
      <div className="flex">
        <IconButton>
          <Icon
            sx={{ color: "white" }}
            onClick={() => window.location.reload()}
          >
            refresh
          </Icon>
        </IconButton>
      </div>
    </>
  );
}

export default App;
