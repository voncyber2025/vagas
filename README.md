# Vagas FinCon

Site de vagas de Financeiro, Contábil, Administrativo e DP.

- `index.html` – o site (mapa, filtros, vagas novas, vistas/acessadas).
- `api/vagas.js` – função do Vercel que lê as planilhas do Google Drive e entrega as vagas ao site.

## Planilhas lidas
As duas precisam estar compartilhadas como **"Qualquer pessoa com o link – Leitor"**:
- Vagas Python - site (preenchida pelo `buscar_vagas.py`)
- Vagas Contabeis, aba "Vagas abertas" (preenchida pela busca do Claude)

Para trocar ou incluir planilhas, edite a lista `FONTES` em `api/vagas.js`.

## Atualização
O site lê as planilhas sempre que alguém abre a página (com cache de 5 minutos).
Não é preciso publicar de novo no Vercel quando as vagas mudam.

Nunca coloque o arquivo `credencial_google.json` neste repositório.
