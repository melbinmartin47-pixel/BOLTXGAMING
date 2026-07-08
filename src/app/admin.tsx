import { doc, updateDoc } from "firebase/firestore";
import { useState } from 'react';
import { db } from '../firebaseConfig';

export default function AdminPage() {
  const [pass, setPass] = useState("");
  const [auth, setAuth] = useState(false);

  // Match aur Registration status update karne ka function
  const updateStatus = async (match, open) => {
    try {
      await updateDoc(doc(db, "settings", "matchInfo"), {
        currentMatch: match,
        registrationOpen: open
      });
      alert("Success: " + match + " (Reg: " + open + ")");
    } catch (e) { alert("Error: " + e.message); }
  };

  if (!auth) return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>Admin Login</h1>
      <input type="password" onChange={(e) => setPass(e.target.value)} style={{ padding: 10 }} />
      <button onClick={() => pass === "143555" ? setAuth(true) : alert("Galat Password!")} style={{ padding: 10 }}>Login</button>
    </div>
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Control Panel</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 300 }}>
        <button onClick={() => updateStatus("Match 1", true)}>Set Match 1 (Open)</button>
        <button onClick={() => updateStatus("Match 2", true)}>Set Match 2 (Open)</button>
        <button onClick={() => updateStatus("Finished", false)}>Close All</button>
      </div>
    </div>
  );
}