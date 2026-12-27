import { Icon, IconButton, Typography } from "@mui/material";
import { useState } from "react";
import "./App.css";
import Scoresheet from "./components/Scoresheet";

function App() {
  const [board, setBoard] = useState();
  const [modules, setModules] = useState();

  const handleShuffle = () => {
    setBoard(Math.floor(Math.random() * 4));
    setModules(Math.floor(Math.random() * 4));
  };

  const [winner, setWinner] = useState(localStorage.getItem("winner") || "");

  const updateWinner = (name) => {
    setWinner(name);
    localStorage.setItem("winner", name);
  };

  return (
    <>
      {/* Board picker */}
      <div className="flex board">
        <Typography sx={{ color: board == 0 ? "gold" : "lightgray", weight: 900 }}>
          A
        </Typography>
        <Typography sx={{ color: board == 1 ? "gold" : "lightgray" }}>
          B
        </Typography>
        <IconButton>
          <Icon sx={{ color: "white" }} onClick={handleShuffle}>
            shuffle
          </Icon>
        </IconButton>
        <Typography sx={{ color: board == 2 ? "plum" : "lightgray" }}>
          C
        </Typography>
        <Typography sx={{ color: board == 3 ? "plum" : "lightgray" }}>
          D
        </Typography>
      </div>

      {/* Modules */}
      <div className="flex board">
        <Icon
          sx={{ color: modules == 1 || modules == 3 ? "gold" : "lightgray" }}
        >
          pets
        </Icon>
        <Icon
          sx={{ color: modules == 2 || modules == 3 ? "plum" : "lightgray" }}
        >
          park
        </Icon>
      </div>

      {/* Scoresheets */}
      <div className="flex">
        <Scoresheet
          name={"Heidi"}
          winner={winner}
          updateWinner={updateWinner}
        />
        <Scoresheet name={"Greg"} winner={winner} updateWinner={updateWinner} />
      </div>

      {/* Reload button */}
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
