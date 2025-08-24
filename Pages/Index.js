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
      <div style={{ padding: 20 }}>
        <h1>Discover & Share Referral Codes</h1>
        <button onClick={() => setLoggedIn(true)}>Continue with Facebook</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Referral Dashboard</h2>
      <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={addMyCode}>Share My Code</button>
      <ul>
        {filtered.map(c => (
          <li key={c.id}>{c.friend} shared {c.brand} code: {c.code}</li>
        ))}
      </ul>
    </div>
  );
}
