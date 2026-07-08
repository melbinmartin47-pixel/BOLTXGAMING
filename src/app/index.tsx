import { addDoc, collection, doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from 'react';
import { db } from '../firebaseConfig';

export default function RegistrationPage() {
  const [matchInfo, setMatchInfo] = useState({ currentMatch: "Loading...", registrationOpen: false });
  const [teamName, setTeamName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", "matchInfo"), (doc) => {
      if (doc.exists()) setMatchInfo(doc.data());
    });
    return () => unsub();
  }, []);

  const handleRegister = async () => {
    if (!teamName || !whatsapp) return alert("Details bharein!");
    try {
      await addDoc(collection(db, "registrations"), {
        teamName,
        whatsapp,
        match: matchInfo.currentMatch,
        timestamp: new Date()
      });
      alert("Registration Successful!");
      setTeamName(""); setWhatsapp("");
    } catch (e) { alert(e.message); }
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial', maxWidth: '500px' }}>
      {/* Tournament Details */}
      <h1 style={{ color: '#2c3e50' }}>THEBOLTXGAMING Tournament</h1>
      <h3 style={{ color: '#e67e22' }}>Live Match: {matchInfo.currentMatch}</h3>
      
      {matchInfo.registrationOpen ? (
        <div style={{ padding: 20, border: '2px solid #27ae60', borderRadius: 10, backgroundColor: '#f9f9f9' }}>
          <p style={{ color: 'green', fontWeight: 'bold' }}>Registration is Open!</p>
          <input placeholder="Team Name" value={teamName} onChange={(e) => setTeamName(e.target.value)} style={{ display: 'block', width: '100%', padding: 10, margin: '10px 0' }} />
          <input placeholder="WhatsApp Number" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} style={{ display: 'block', width: '100%', padding: 10, margin: '10px 0' }} />
          <button onClick={handleRegister} style={{ width: '100%', padding: 12, backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
            Submit Registration
          </button>
        </div>
      ) : (
        <div style={{ padding: 20, border: '2px solid #c0392b', borderRadius: 10, backgroundColor: '#fdf2f2' }}>
          <h2 style={{ color: '#c0392b' }}>Registration Closed</h2>
          <p>Stay tuned for the next match!</p>
        </div>
      )}
    </div>
  );
}