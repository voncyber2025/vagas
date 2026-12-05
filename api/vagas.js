// Função do Vercel: lê as planilhas do Google Drive e entrega as vagas para o site.
// As planilhas precisam estar compartilhadas como "Qualquer pessoa com o link: Leitor".
// Para incluir outra planilha, acrescente uma linha em FONTES (id = trecho do link entre /d/ e /edit;
// gid = número que aparece depois de "gid=" no link da aba).

const FONTES = [
  { nome: "Busca Python", id: "10UT_hgZJPM36ZsPx0dtf7XHzH9LE75d0GJsPDyHujA4", gid: "1459990496" },
  { nome: "Vagas Contabeis", id: "1kw7NFiKOFEtD8vfMh9BjjnPaaU5s8kP3qu9s_vbGNbc", gid: "0" },
];

function lerCSV(texto) {
  const linhas = [];
  let linha = [], campo = "", aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"') {
        if (texto[i + 1] === '"') { campo += '"'; i++; } else aspas = false;
      } else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === ",") { linha.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      linha.push(campo); campo = "";
      if (linha.some((x) => x !== "")) linhas.push(linha);
      linha = [];
    } else campo += c;
  }
  linha.push(campo);
  if (linha.some((x) => x !== "")) linhas.push(linha);
  return linhas;
}

async function lerFonte(f) {
  const url = `https://docs.google.com/spreadsheets/d/${f.id}/export?format=csv&gid=${f.gid}`;
  try {
    const r = await fetch(url, { redirect: "follow" });
    if (!r.ok) throw new Error(`o Google respondeu ${r.status}`);
    const texto = await r.text();
    if (/^\s*</.test(texto)) {
      throw new Error("a planilha não está compartilhada como 'Qualquer pessoa com o link'");
    }
    return { nome: f.nome, ok: true, rows: lerCSV(texto) };
  } catch (e) {
    return { nome: f.nome, ok: false, err: String((e && e.message) || e) };
  }
}

module.exports = async (req, res) => {
  const fontes = await Promise.all(FONTES.map(lerFonte));
  // guarda o resultado por 5 minutos para o site abrir rápido
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  res.status(200).json({ geradoEm: new Date().toISOString(), fontes });
};
