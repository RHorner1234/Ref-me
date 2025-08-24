import { useState } from "react";

export default function Home() {
  const dummyCodes = [
    { id: 1, friend: "Alice", brand: "Uber", code: "SAVE10" },
    { id: 2, friend: "Bob", brand: "Airbnb", code: "STAY50" },
    { id: 3, friend: "Charlie", brand: "Spotify", code: "FREE3M" },
    { id: 4, friend: "Diana", brand: "Amazon", code: "PRIME15" }
  ];

  const [loggedIn, setLoggedIn] = useState(false);
  const [search, setSearch] = useState("");
  const [codes, setCodes] = useState(dummyCodes);

  const filtered = codes.filter(
    (c) =>
      c.brand.toLowerCase().includes(search.toLowerCase()) ||
      c.friend.toLowerCase().includes(search.toLowerCase())
  );

  const addMyCode = () => {
    const newCode = { id: codes.length + 1, friend: "You", brand: "Netflix", code: "STREAM30" };
    setCodes([newCode, ...codes]);
  };

  if (!loggedIn) {
    return (
      <div style={{ padding: 20, textAlign: "center" }}>
        <h1 style={{ fontSize: 24, marginBottom: 20 }}>Discover & Share Referral Codes</h1>
        <button onClick={() => setLoggedIn(true)} style={{ backgroundColor: "#1877F2", color: "white", padding: 10, borderRadius: 6, width: "80%" }}>
          Continue with Facebook
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: "auto" }}>
      <h2 style={{ fontSize: 20, marginBottom: 10 }}>Referral Dashboard</h2>
      <input 
        placeholder="Search brands or friends..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)} 
        style={{ padding: 8, width: "100%", marginBottom: 10, borderRadius: 5, border: "1px solid #ccc" }}
      />
      <button onClick={addMyCode} style={{ backgroundColor: "#28a745", color: "white", padding: 10, width: "100%", borderRadius: 6, marginBottom: 15 }}>
        Share My Code
      </button>
      <div>
        {filtered.map(c => (
          <div key={c.id} style={{ padding: 10, border: "1px solid #ddd", borderRadius: 6, marginBottom: 8 }}>
            <strong>{c.friend}</strong> shared <strong>{c.brand}</strong> code: {c.code}
            <div style={{ marginTop: 5 }}>
              <button style={{ marginRight: 5, padding: 5, borderRadius: 4, border: "1px solid #aaa" }}>Copy</button>
              <button style={{ padding: 5, borderRadius: 4, backgroundColor: "#1877F2", color: "white", border: "none" }}>Share</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p style={{ color: "#888", textAlign: "center" }}>No codes found.</p>}
      </div>
    </div>
  );
}
