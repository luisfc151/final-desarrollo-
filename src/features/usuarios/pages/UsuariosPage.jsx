import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../service/usuarioService";
import UserCard from "../components/UserCard";

export default function UsuariosPage() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function cargarUsuarios() {
      try {
        const data = await getUsers(12);
        setUsers(data);
      } catch (err) {
        setError("No se pudieron cargar los usuarios.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    cargarUsuarios();
  }, []);

  if (loading) return <p style={{ padding: "24px", color: "#757575" }}>Cargando usuarios...</p>;
  if (error)   return <p style={{ padding: "24px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h2 style={{ margin: "0 0 20px", fontWeight: 400, fontSize: "22px" }}>Users</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => navigate(`/usuario/${user.id}`, { state: { user } })}
          />
        ))}
      </div>
    </div>
  );
}
