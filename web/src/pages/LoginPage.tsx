import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useLogin } from "../hooks/useAuth";

const LoginPage = () => {
  const loginMutation = useLogin();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    loginMutation.mutate({ email, password });
  };

  return (
    <div>
      <Navbar />
      <main style={{ display: "flex", justifyContent: "center", padding: "4rem 1.5rem" }}>
        <div className="card" style={{ width: "100%", maxWidth: "420px" }}>
          <h2 style={{ marginTop: 0 }}>Entrar</h2>
          <p style={{ color: "#475569" }}>Acesse o painel para gerenciar seus briefings inteligentes.</p>
          <form onSubmit={handleSubmit} className="grid" style={{ gap: "1rem", marginTop: "2rem" }}>
            <div>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>E-mail</label>
              <input type="email" name="email" placeholder="voce@empresa.com" required />
            </div>
            <div>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Senha</label>
              <input type="password" name="password" placeholder="••••••" required />
            </div>
            {loginMutation.isError && (
              <span style={{ color: "#b91c1c" }}>Não foi possível entrar. Verifique os dados.</span>
            )}
            <button className="btn" type="submit" disabled={loginMutation.isPending}>
              {loginMutation.isPending ? "Entrando..." : "Entrar"}
            </button>
            <p style={{ color: "#475569", fontSize: "0.9rem" }}>
              Ainda não tem conta? <Link to="/register">Crie agora</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
