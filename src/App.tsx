import { useEffect, useState } from "react";
import { Users } from "./Users";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const demoUsers = [
      {
        id: 1,
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        id: 2,
        name: "Michael Smith",
        email: "michael.smith@example.com",
        avatar: "https://randomuser.me/api/portraits/men/22.jpg",
      },
      {
        id: 3,
        name: "Sofia Lee",
        email: "sofia.lee@example.com",
        avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      },
    ];

    setTimeout(() => {
      setUsers(demoUsers);
      setIsLoading(false);
    }, 1000);
  }, []);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="card">
        <h1>👥 Список пользователей</h1>

        <input
          type="text"
          placeholder="🔍 Поиск по имени..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <Users users={filtered} isLoading={isLoading} />
      </div>
    </div>
  );
}

