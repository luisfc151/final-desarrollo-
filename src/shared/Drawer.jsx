import { useNavigate } from "react-router-dom";

export default function Drawer({ open, activePage }) {
  const navigate = useNavigate();

  if (!open) return null;

  const items = [
    { label: "Productos", path: "/productos", active: activePage === "products" },
    { label: "Usuarios",  path: "/usuarios",  active: activePage === "users" },
  ];

  return (
    <nav style={{ width: "200px", backgroundColor: "white", borderRight: "1px solid #e0e0e0", flexShrink: 0, paddingTop: "8px" }}>
      {items.map(item => (
        <button
          key={item.path}
          onClick={() => navigate(item.path)}
          style={{
            display: "flex", alignItems: "center", gap: "12px",
            width: "100%", padding: "14px 20px", border: "none",
            background: item.active ? "#e3f2fd" : "transparent",
            color: item.active ? "#1976d2" : "#424242",
            cursor: "pointer", fontSize: "14px", textAlign: "left",
            fontWeight: item.active ? 600 : 400,
          }}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
