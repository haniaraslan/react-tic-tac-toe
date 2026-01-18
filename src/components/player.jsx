import { useState } from "react";
import "../index.css";

export default function Player({
  initialName,
  playerSymbol,
  isActive,
  savePlayerName,
}) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleOnClick() {
    setIsEditing((editing) => !editing);
    if (isEditing) {
      savePlayerName(playerSymbol, playerName);
    }
  }

  function handleOnChange(event) {
    setPlayerName(event.target.value);
  }

  let PlayerNameBox = <span className="player-name">{playerName}</span>;
  if (isEditing) {
    PlayerNameBox = (
      <input
        type="text"
        required
        value={playerName}
        onChange={handleOnChange}
      />
    );
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {PlayerNameBox}
        <span className="player-symbol">{playerSymbol}</span>
      </span>
      <button onClick={handleOnClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
