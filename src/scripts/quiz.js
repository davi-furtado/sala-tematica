import questoes from '../data/questoes.json'

const TOTAL = 10
const LETRAS = 'ABCDE'
const $ = (id) => document.getElementById(id)

let selecionadas = []
let respostas = []
let atual = 0

function criar(tag, classe, texto) {
  const el = document.createElement(tag)
  if (classe) el.className = classe
  if (texto !== undefined) el.textContent = texto
  return el
}

function embaralhar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

// sorteia passando por um tema de cada vez, para nenhuma atividade ficar de fora
function sortear() {
  const temas = [...new Set(questoes.map((q) => q.tema))].map((t) => questoes.filter((q) => q.tema === t))
  const filas = embaralhar(temas).map(embaralhar)
  const escolhidas = []
  for (let rodada = 0; escolhidas.length < TOTAL; rodada++) {
    for (const fila of filas) {
      if (fila[rodada] && escolhidas.length < TOTAL) escolhidas.push(fila[rodada])
    }
  }
  return embaralhar(escolhidas)
}

function mostrarPergunta() {
  const q = selecionadas[atual]
  $('quiz-contador').textContent = `Pergunta ${atual + 1} de ${selecionadas.length}`
  $('quiz-progresso').max = selecionadas.length
  $('quiz-progresso').value = respostas.filter((r) => r !== undefined).length
  $('quiz-pergunta').textContent = q.pergunta

  $('quiz-alternativas').replaceChildren(
    ...q.alternativas.map((texto, i) => {
      const label = criar('label', 'alternativa')
      const radio = criar('input')
      radio.type = 'radio'
      radio.name = 'resposta'
      radio.checked = respostas[atual] === i
      radio.addEventListener('change', () => {
        respostas[atual] = i
        $('quiz-progresso').value = respostas.filter((r) => r !== undefined).length
        $('btn-avancar').disabled = false
      })
      label.append(radio, criar('span', '', `${LETRAS[i]}) ${texto}`))
      return label
    })
  )

  $('btn-voltar').disabled = atual === 0
  $('btn-avancar').disabled = respostas[atual] === undefined
  $('btn-avancar').textContent = atual === selecionadas.length - 1 ? 'Finalizar' : 'Próxima'
}

function mostrarResultado() {
  const acertos = selecionadas.filter((q, i) => respostas[i] === q.correta).length
  $('pontuacao').textContent = `Você acertou ${acertos} de ${selecionadas.length}.`

  $('revisao').replaceChildren(
    ...selecionadas.map((q, i) => {
      const certo = respostas[i] === q.correta
      const item = criar('li', certo ? 'certo' : 'errado')
      item.append(criar('p', 'revisao-pergunta', q.pergunta))
      if (!certo) {
        item.append(criar('p', 'sua', `❌ Sua resposta: ${q.alternativas[respostas[i]]}`))
      }
      item.append(criar('p', 'correta', `✅ Correta: ${q.alternativas[q.correta]}`))
      return item
    })
  )

  $('quiz-form').hidden = true
  $('resultado').hidden = false
  $('resultado-titulo').focus()
}

function iniciar() {
  selecionadas = sortear()
  respostas = []
  atual = 0
  $('resultado').hidden = true
  $('quiz-form').hidden = false
  mostrarPergunta()
  window.scrollTo(0, 0)
}

$('quiz-form').addEventListener('submit', (evento) => {
  evento.preventDefault()
  if (respostas[atual] === undefined) return
  if (atual === selecionadas.length - 1) return mostrarResultado()
  atual++
  mostrarPergunta()
  $('quiz-pergunta').focus()
})

$('btn-voltar').addEventListener('click', () => {
  atual--
  mostrarPergunta()
  $('quiz-pergunta').focus()
})

$('btn-refazer').addEventListener('click', iniciar)

iniciar()
