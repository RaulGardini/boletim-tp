import './style.css'
import html2canvas from 'html2canvas'
import { MODELOS } from './modelos.js'

let modelo = MODELOS[0] // boletim escolhido na primeira tela

const colunas = () =>
  modelo.notas
    .map(([, n, e]) => `<th class="col">${e ? `<span class="emo">${e}</span>` : ''}${n.startsWith('★') ? `<span class="estrelas">${n}</span>` : n}</th>`)
    .join('')

// ---------- Armazenamento (localStorage, por boletim e professora) ----------
// O boletim anterior continua na chave original, para não perder o que já foi salvo.
const chave = (nome) => (modelo.antigo ? 'tp:alunas:' : `tp:${modelo.id}:alunas:`) + nome.trim().toLowerCase()
const temAntigo = () =>
  Object.keys(localStorage).some((k) => k.startsWith('tp:alunas:') && localStorage.getItem(k) !== '[]')
const getProfessora = () => localStorage.getItem('tp:professora') || ''
const setProfessora = (n) => localStorage.setItem('tp:professora', n)
const lerAlunas = () => JSON.parse(localStorage.getItem(chave(getProfessora())) || '[]')
const salvarAlunas = (lista) => localStorage.setItem(chave(getProfessora()), JSON.stringify(lista))
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const app = document.getElementById('app')

// ---------- Rotas simples por hash ----------
// #/ escolha do boletim | #/<modelo> lista | #/<modelo>/<aluna> boletim
const irPara = (h) => (location.hash === h ? rotear() : (location.hash = h))
function rotear() {
  const [, idModelo, idAluna] = location.hash.split('/')
  const m = MODELOS.find((x) => x.id === idModelo)
  document.documentElement.dataset.tema = m ? m.tema : 'ouro'
  window.scrollTo(0, 0)
  if (!m) return telaEscolha()
  modelo = m
  if (!getProfessora()) return telaLogin()
  if (idAluna) return telaBoletim(idAluna)
  return telaLista()
}
window.addEventListener('hashchange', rotear)

const cabecalho = (extra = '') => `
  <header class="topo">
    <div class="marca">
      <span class="marca-sub">Academia</span>
      <span class="marca-nome">Tereza Passos</span>
    </div>
    ${extra}
  </header>`

// ---------- Tela 1: escolha do boletim ----------
function telaEscolha() {
  const opcoes = MODELOS.filter((m) => !m.antigo || temAntigo())
  app.innerHTML = `
    <main class="centro">
      <div class="cartao login">
        ${cabecalho()}
        <h1>Boletim de Ballet</h1>
        <p class="ola">Escolha a turma:</p>
        <nav class="escolha">
          ${opcoes.map((m) => `<a class="btn grande opcao ${m.antigo ? 'antigo' : ''}" data-tema="${m.tema}" href="#/${m.id}">${m.nome}</a>`).join('')}
        </nav>
      </div>
    </main>`
}

// ---------- Tela 2: nome da professora ----------
function telaLogin() {
  app.innerHTML = `
    <main class="centro">
      <div class="cartao login">
        ${cabecalho()}
        <h1>${modelo.nome}</h1>
        <form id="f-login">
          <label for="prof">Nome da professora</label>
          <input id="prof" autocomplete="name" placeholder="Digite seu nome" required />
          <button class="btn primario" type="submit">Entrar</button>
        </form>
        <p class="dica">Suas alunas ficam salvas neste aparelho, pelo seu nome.</p>
        <a class="btn link" href="#/">← Escolher outra turma</a>
      </div>
    </main>`
  document.getElementById('f-login').onsubmit = (e) => {
    e.preventDefault()
    const n = document.getElementById('prof').value.trim()
    if (!n) return
    setProfessora(n)
    rotear()
  }
}

// ---------- Tela 3: lista de alunas ----------
function telaLista() {
  const alunas = lerAlunas().sort((a, b) => a.nome.localeCompare(b.nome))
  app.innerHTML = `
    <main class="pagina">
      ${cabecalho(`<a class="btn link" href="#/">← Turmas</a>`)}
      <h1>${modelo.nome}</h1>
      <p class="ola">Olá, <strong>${esc(getProfessora())}</strong> · <button class="btn link" id="sair">Trocar professora</button></p>
      <button class="btn primario grande" id="nova">+ Nova aluna</button>
      <ul class="lista">
        ${
          alunas.length
            ? alunas
                .map(
                  (a) => `
          <li>
            <a href="#/${modelo.id}/${a.id}">
              <span class="nome">${esc(a.nome || 'Sem nome')}</span>
              <span class="meta">${esc(a.turma || '')}</span>
            </a>
          </li>`
                )
                .join('')
            : '<li class="vazio">Nenhuma aluna cadastrada ainda.</li>'
        }
      </ul>
    </main>`
  document.getElementById('nova').onclick = () => {
    const lista = lerAlunas()
    const a = { id: novoId(), nome: '', turma: '', notas: {}, obs: '' }
    lista.push(a)
    salvarAlunas(lista)
    location.hash = `#/${modelo.id}/${a.id}`
  }
  document.getElementById('sair').onclick = () => {
    localStorage.removeItem('tp:professora')
    rotear()
  }
}

// ---------- Tela 4: boletim da aluna ----------
function telaBoletim(id) {
  const lista = lerAlunas()
  const aluna = lista.find((a) => a.id === id)
  if (!aluna) {
    irPara('#/' + modelo.id)
    return
  }

  const salvar = () => {
    const l = lerAlunas()
    const i = l.findIndex((a) => a.id === id)
    l[i] = aluna
    salvarAlunas(l)
    const s = document.getElementById('salvo')
    s.textContent = 'Salvo ✓'
    clearTimeout(salvar.t)
    salvar.t = setTimeout(() => (s.textContent = ''), 1500)
  }

  app.innerHTML = `
    <main class="pagina">
      ${cabecalho(`<a class="btn link" href="#/${modelo.id}">← Alunas</a>`)}
      <h1>${modelo.nome}</h1>
      <section class="cartao">
        <div class="campos">
          <label>Nome da aluna<input data-campo="nome" value="${esc(aluna.nome)}" placeholder="Nome completo" /></label>
          <label>Turma<input data-campo="turma" value="${esc(aluna.turma)}" placeholder="Ex.: Terça e quinta, 15h" /></label>        </div>

        ${modelo.secoes.map(
          (s) => `
          <h2>${s.titulo}</h2>
          <table class="tabela">
            <thead><tr><th>Critérios de Avaliação</th>${colunas()}</tr></thead>
            <tbody>
              ${s.criterios
                .map(
                  ([k, txt]) => `
                <tr>
                  <td>${txt}</td>
                  ${modelo.notas.map(
                    ([v, n, e]) =>
                      `<td class="col"><button class="marca-nota ${e ? 'emoji' : ''} ${aluna.notas[k] === v ? 'on' : ''}" data-k="${k}" data-v="${v}" aria-label="${n.replace('\u00AD', '')}">${e || ''}</button></td>`
                  ).join('')}
                </tr>`
                )
                .join('')}
            </tbody>
          </table>`
        ).join('')}

        <h2>Observações</h2>
        <textarea data-campo="obs" rows="5" placeholder="Escreva aqui...">${esc(aluna.obs)}</textarea>
        <p class="dica">Professora: ${esc(getProfessora())} <span id="salvo" class="salvo"></span></p>
      </section>

      <div class="acoes">
        <button class="btn primario" id="compartilhar">Compartilhar</button>
        <button class="btn" id="baixar">Baixar imagem</button>
        <button class="btn" id="pdf">Imprimir / PDF</button>
        <button class="btn perigo" id="excluir">Excluir</button>
      </div>
    </main>
    <div id="impressao"></div>`

  app.querySelectorAll('[data-campo]').forEach((el) => {
    el.oninput = () => {
      aluna[el.dataset.campo] = el.value
      salvar()
    }
  })

  app.querySelectorAll('.marca-nota').forEach((b) => {
    b.onclick = () => {
      const { k, v } = b.dataset
      aluna.notas[k] = aluna.notas[k] === v ? undefined : v
      app.querySelectorAll(`.marca-nota[data-k="${k}"]`).forEach((x) => x.classList.toggle('on', aluna.notas[k] === x.dataset.v))
      salvar()
    }
  })

  document.getElementById('excluir').onclick = () => {
    if (!confirm(`Excluir o boletim de ${aluna.nome || 'esta aluna'}?`)) return
    salvarAlunas(lerAlunas().filter((a) => a.id !== id))
    irPara('#/' + modelo.id)
  }

  document.getElementById('pdf').onclick = () => {
    montarBoletimFinal(aluna)
    window.print()
  }

  document.getElementById('baixar').onclick = async () => {
    const blob = await gerarImagem(aluna)
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = nomeArquivo(aluna)
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }

  document.getElementById('compartilhar').onclick = async () => {
    const blob = await gerarImagem(aluna)
    const arquivo = new File([blob], nomeArquivo(aluna), { type: 'image/png' })
    if (navigator.canShare && navigator.canShare({ files: [arquivo] })) {
      try {
        await navigator.share({ files: [arquivo], title: 'Boletim – ' + aluna.nome, text: 'Boletim de ' + aluna.nome })
      } catch {
        /* cancelado */
      }
    } else {
      alert('Este navegador não permite compartilhar direto. A imagem será baixada para você enviar.')
      document.getElementById('baixar').click()
    }
  }
}

const nomeArquivo = (a) => 'boletim-' + (a.nome || 'aluna').trim().toLowerCase().replace(/\s+/g, '-') + '.png'

// ---------- Boletim final (para imagem / impressão) ----------
function montarBoletimFinal(a) {
  const el = document.getElementById('impressao')
  el.innerHTML = `
    <div class="final" id="final">
      <div class="final-topo">
        <span class="marca-sub">Academia</span>
        <span class="marca-nome">Tereza Passos</span>
        <span class="final-titulo">Boletim – ${modelo.nome}</span>
      </div>
      <div class="final-dados">
        <div><b>Aluna:</b> ${esc(a.nome)}</div>
        <div><b>Turma:</b> ${esc(a.turma)}</div>
        <div><b>Professora:</b> ${esc(getProfessora())}</div>
      </div>
      ${modelo.secoes.map(
        (s) => `
        <h2>${s.titulo}</h2>
        <table class="tabela">
          <thead><tr><th>Critérios de Avaliação</th>${colunas().replaceAll('\u00AD', '')}</tr></thead>
          <tbody>${s.criterios
            .map(
              ([k, txt]) =>
                `<tr><td>${txt}</td>${modelo.notas.map(([v, , e]) => `<td class="col x">${a.notas[k] === v ? e || '✕' : ''}</td>`).join('')}</tr>`
            )
            .join('')}</tbody>
        </table>`
      ).join('')}
      <h2>Observações</h2>
      <div class="final-obs">${esc(a.obs) || '&nbsp;'}</div>
    </div>`
  return document.getElementById('final')
}

async function gerarImagem(a) {
  const el = montarBoletimFinal(a)
  document.getElementById('impressao').classList.add('render')
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: null })
  document.getElementById('impressao').classList.remove('render')
  return new Promise((r) => canvas.toBlob(r, 'image/png'))
}

rotear()
