# Desafio Tech — Hardware & IA 💻🤖

Um quiz interativo focado em conhecimentos básicos e intermediários sobre Hardware e Inteligência Artificial. O projeto consome as perguntas dinamicamente através de um arquivo JSON, garantindo partidas únicas a cada carregamento.

## 🚀 Funcionalidades

* **Sorteio Dinâmico:** Carrega e embaralha perguntas de um banco de dados local (`questoes.json`), exibindo 10 questões aleatórias por vez.
* **Validação de Formulário:** Uma pergunta por vez; só avança depois de responder.
* **Feedback Visual:** Ao finalizar, mostra a pontuação e a revisão de cada pergunta.
* **Interface Responsiva:** Estruturado de forma semântica com formulários (`<form>` e `<input type="radio">`) e estilizado com CSS próprio.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica do formulário.
* **CSS3:** Layout responsivo com o tema do site.
* **JavaScript (Vanilla):** Lógica de embaralhamento (`Math.random()`), renderização de elementos no DOM e validação.
* **JSON:** Armazenamento das perguntas, alternativas e gabarito.

