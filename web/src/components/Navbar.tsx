import { Link } from "react-router-dom";

import { useAuthStore } from "../store/auth";
import { useLogout } from "../hooks/useAuth";

const Navbar = () => {
  const token = useAuthStore((state) => state.token);
  const userName = useAuthStore((state) => state.userName);
  const logout = useLogout();

  return (
    <header style={{ padding: "1.5rem 0" }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: "1.25rem" }}>
          BriefCreator AI
        </Link>
        <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link to="/#planos">Planos</Link>
          <Link to="/#recursos">Recursos</Link>
          {token ? (
            <>
              <Link to="/app">Dashboard</Link>
              {userName && <span style={{ fontSize: "0.9rem", color: "#64748b" }}>{userName}</span>}
              <button className="btn" style={{ padding: "0.5rem 1rem" }} onClick={logout}>
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Entrar</Link>
              <Link to="/register" className="btn" style={{ padding: "0.5rem 1rem" }}>
                Criar conta
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
