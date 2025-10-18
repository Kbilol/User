import React from "react";

interface Props {
  users: {
    id: number;
    name: string;
    email: string;
    avatar: string;
  }[];
  isLoading: boolean;
}

export const Users: React.FC<Props> = ({ users, isLoading }) => {
  if (isLoading) {
    return <p className="loading">⏳ Загрузка пользователей...</p>;
  }

  if (users.length === 0) {
    return <p className="not-found">❌ Пользователи не найдены</p>;
  }

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id} className="user-item">
          <img src={user.avatar} alt={user.name} className="avatar" />
          <div className="user-info">
            <p className="user-name">{user.name}</p>
            <p className="user-email">{user.email}</p>
          </div>
          <button className="invite-btn">Пригласить</button>
        </li>
      ))}
    </ul>
  );
};
