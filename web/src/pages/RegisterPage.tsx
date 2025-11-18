import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useRegister } from "../hooks/useAuth";

const RegisterPage = () => {
  const registerMutation = useRegister();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    registerMutation.mutate({
      full_name: String(formData.get("full_name")),
      email: String(formData.get("email")),
      password: String(formData.get("password"))
    });
  };

  return (
    <div>
      <Navbar />
      <main style={{ display: "flex", justifyContent: "center", padding: "4rem 1.5rem" }}>
        <div className="card" style={{ width: "100%", maxWidth: "480px" }}>
          <h2 style={{ marginTop: 0 }}>Criar conta</h2>
          <p style={{ color: "#475569" }}>
            Ganhe 14 dias grátis para testar o fluxo completo de geração de briefings com IA.
          </p>
          <form onSubmit={handleSubmit} className="grid" style={{ gap: "1rem", marginTop: "2rem" }}>
            <div>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Nome completo</label>
              <input name="full_name" placeholder="Seu nome" required />
            </div>
            <div>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>E-mail corporativo</label>
              <input type="email" name="email" placeholder="voce@empresa.com" required />
            </div>
            <div>
              <label style={{ display: "block", fontWeight: 600, marginBottom: "0.5rem" }}>Senha</label>
              <input type="password" name="password" placeholder="Mínimo 8 caracteres" required />
            </div>
            {registerMutation.isError && (
              <span style={{ color: "#b91c1c" }}>Não foi possível criar a conta. Tente novamente.</span>
            )}
            <button className="btn" type="submit" disabled={registerMutation.isPending}>
              {registerMutation.isPending ? "Criando conta..." : "Criar conta"}
            </button>
            <p style={{ color: "#475569", fontSize: "0.9rem" }}>
              Já possui uma conta? <Link to="/login">Faça login</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
