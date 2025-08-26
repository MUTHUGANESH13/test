import React, { useEffect, useState } from "react";
import { getGates } from "../services/gateService";

function GateList() {
  const [gates, setGates] = useState([]);

  useEffect(() => {
    getGates().then(data => setGates(data));
  }, []);

  return (
    <ul>
      {gates.map(gate => (
        <li key={gate.id}>{gate.name} - {gate.status}</li>
      ))}
    </ul>
  );
}

export default GateList;
