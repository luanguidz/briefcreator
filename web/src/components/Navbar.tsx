import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { useAuthStore } from "../store/auth";
import { useLogout } from "../hooks/useAuth";

const Navbar = () => {
  const token = useAuthStore((state) => state.token);
  const userName = useAuthStore((state) => state.userName);
  const logout = useLogout();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const renderAuthLinks = () =>
    token ? (
      <>
        <Link to="/app">Dashboard</Link>
        {userName && <span style={{ fontSize: "0.9rem", color: "#64748b" }}>{userName}</span>}
        <button className="btn" style={{ padding: "0.6rem 1.25rem" }} onClick={logout}>
          Sair
        </button>
      </>
    ) : (
      <>
        <Link to="/login">Entrar</Link>
        <Link to="/register" className="btn" style={{ padding: "0.6rem 1.25rem" }}>
          Criar conta
        </Link>
      </>
    );

  const handleAnchorClick = () => setIsOpen(false);

  return (
    <header className="nav">
      <div className="container">
        <div className="nav__inner">
          <Link to="/" style={{ fontWeight: 700, fontSize: "1.35rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span
              style={{
                width: "2rem",
                height: "2rem",
                borderRadius: "0.8rem",
                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                display: "grid",
                placeItems: "center",
                color: "white",
                fontWeight: 700
              }}
            >
              B
            </span>
            BriefCreator
          </Link>
          <nav className="nav__links">
            <a href="#features">Recursos</a>
            <a href="#workflow">Como funciona</a>
            <a href="#pricing">Planos</a>
            <a href="#faq">FAQ</a>
            {renderAuthLinks()}
          </nav>
          <button
            type="button"
            className="nav__mobile-toggle"
            aria-label="Abrir menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
        {isOpen && (
          <div className="mobile-panel">
            <nav>
              <a href="#features" onClick={handleAnchorClick}>
                Recursos
              </a>
              <a href="#workflow" onClick={handleAnchorClick}>
                Como funciona
              </a>
              <a href="#pricing" onClick={handleAnchorClick}>
                Planos
              </a>
              <a href="#faq" onClick={handleAnchorClick}>
                FAQ
              </a>
              {token ? (
                <>
                  <Link to="/app" onClick={() => setIsOpen(false)}>
                    Dashboard
                  </Link>
                  <button className="btn" style={{ padding: "0.7rem 1.4rem" }} onClick={logout}>
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    Entrar
                  </Link>
                  <Link to="/register" className="btn" style={{ padding: "0.7rem 1.4rem" }} onClick={() => setIsOpen(false)}>
                    Criar conta
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
