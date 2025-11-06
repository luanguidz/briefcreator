from __future__ import annotations

from textwrap import dedent

from openai import OpenAI, OpenAIError

from .config import get_settings

settings = get_settings()


PROMPT_TEMPLATE = dedent(
    """
    Você é um estrategista de marketing e precisa criar um briefing completo.
    Forneça um documento claro e estruturado com:
    - Contexto do projeto
    - Objetivos mensuráveis
    - Público-alvo e insights
    - Mensagem principal e tom de voz
    - Entregáveis esperados
    - Cronograma sugerido
    - Métricas de sucesso

    Utilize os dados fornecidos:
    Produto/Serviço: {product}
    Objetivos: {objectives}
    Público-alvo: {audience}
    Tom de voz: {tone}
    Entregáveis desejados: {deliverables}
    Título do projeto: {title}
    """
)


def _fallback_brief(data: dict[str, str]) -> str:
    return dedent(
        f"""
        # {data['title']}

        **Contexto**
        Lançamento da iniciativa "{data['title']}" para promover {data['product']}.

        **Objetivos**
        {data['objectives']}.

        **Público-alvo**
        {data['audience']}.

        **Mensagem e tom**
        Comunicar com tom {data['tone']}, reforçando a proposta de valor do produto.

        **Entregáveis**
        {data['deliverables']}.

        **Cronograma sugerido**
        - Semana 1: Alinhamento e coleta de insights.
        - Semana 2: Desenvolvimento de conceitos e roteiros.
        - Semana 3: Produção dos materiais.
        - Semana 4: Aprovação final e lançamento.

        **Métricas de sucesso**
        - Taxa de conversão x visitantes.
        - Crescimento de leads qualificados.
        - Engajamento com o conteúdo distribuído.
        """
    ).strip()


def generate_brief_content(data: dict[str, str]) -> str:
    if settings.openai_api_key:
        client = OpenAI(api_key=settings.openai_api_key)
        try:
            completion = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "Você é um estrategista de marketing que cria briefings."},
                    {"role": "user", "content": PROMPT_TEMPLATE.format(**data)},
                ],
                temperature=0.7,
            )
            return completion.choices[0].message.content or _fallback_brief(data)
        except OpenAIError:
            return _fallback_brief(data)
    return _fallback_brief(data)
