
import { useEffect, useState } from "react";
import axios from "axios";

const API = process.env.REACT_APP_BACKEND_URL + "/api";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(API + "/server-data")
      .then(res => setData(res.data))
      .catch(() => setData(null));
  }, []);

  return (
    <div style={{padding:20, fontFamily:"Arial"}}>
      <h1>Diamond City Monitor</h1>
      {data ? (
        <div>
          <p><strong>Serveur:</strong> {data.hostname}</p>
          <p><strong>Joueurs:</strong> {data.clients}/{data.sv_maxclients}</p>
        </div>
      ) : (
        <p>Chargement ou erreur...</p>
      )}
    </div>
  );
}

export default App;
