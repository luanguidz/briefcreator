# BriefCreator AI

Aplicação SaaS para geração de briefings com IA. O projeto é composto por uma API em FastAPI e um front-end React (Vite + TypeScript).

## Arquitetura

- **server/**: API FastAPI com autenticação JWT, geração de briefing com fallback e persistência em SQLite via SQLModel.
- **web/**: SPA em React com dashboard, landing page comercial e integração com a API.

## Requisitos

- Python 3.11+
- Node.js 18+
- (Opcional) Chave da API OpenAI via variável `BRIEF_OPENAI_API_KEY`

## Configuração Backend

```bash
cd server
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Variáveis de ambiente (opcional)
export BRIEF_SECRET_KEY="troque-por-uma-chave-segura"
export BRIEF_OPENAI_API_KEY="sua-chave-openai"

uvicorn app.main:app --reload
```

A API ficará acessível em `http://localhost:8000` e inclui documentação automática em `/docs`.

## Configuração Front-end

```bash
cd web
npm install
npm run dev
```

O front-end estará em `http://localhost:5173` com proxy para `/api` apontando para a API local.

## Fluxo de uso

1. Acesse `http://localhost:5173` e crie uma conta.
2. Faça login para acessar o dashboard.
3. Gere um briefing preenchendo o formulário com os dados do projeto.
4. Visualize o rascunho e salve no workspace para manter histórico.
5. Consulte e gerencie briefings existentes, inclusive gerando novas versões.

## Testes rápidos via HTTPie

```bash
http POST :8000/auth/register email=test@example.com password=123456 full_name="Test User"
http POST :8000/auth/login email=test@example.com password=123456
```

Use o token retornado para autenticar nos demais endpoints com o header `Authorization: Bearer <token>`.
