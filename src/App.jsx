import { Icon, IconButton } from "@mui/material";
import { useState } from "react";
import "./App.css";
import Scoresheet from "./components/Scoresheet";

function App() {
  const [board, setBoard] = useState();

  const handleShuffle = () => {
    setBoard(Math.random());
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
        <Icon sx={{ color: board < 0.5 ? "burlywood" : "lightgray" }}>
          kayaking
        </Icon>{" "}
        <IconButton>
          <Icon sx={{ color: "white" }} onClick={handleShuffle}>
            shuffle
          </Icon>
        </IconButton>{" "}
        <Icon sx={{ color: board >= 0.5 ? "deepskyblue" : "lightgray" }}>
          beach_access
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
