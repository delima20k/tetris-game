# Tetris Game 🎮

Um jogo Tetris completo com frontend em HTML5/CSS3/JavaScript e backend em Node.js.

## 📋 Características

### Frontend
- Interface responsiva e moderna
- Controles para desktop e mobile  
- Sistema de pontuação e níveis
- Visualização da próxima peça
- Ranking de melhores pontuações
- Animações e efeitos visuais

### Backend  
- API REST para gerenciamento de pontuações
- Armazenamento em arquivo JSON
- Validação de dados
- Limitação de top 50 pontuações
- Health check endpoint

## 🚀 Como executar

### 1. Frontend
Navegue até a pasta `frontend` e abra o `index.html` em um navegador web.

### 2. Backend

```bash
# Navegar até a pasta backend
cd backend

# Instalar dependências
npm install

# Executar servidor
npm start

# Ou para desenvolvimento (com auto-reload)
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 🎯 Como jogar

### Controles Desktop:
- **←/→**: Mover peça horizontalmente
- **↓**: Acelerar descida
- **↑/Space**: Rotacionar peça
- **P**: Pausar jogo
- **R**: Reiniciar jogo

### Controles Mobile:
Use os botões na tela para controlar o jogo.

## 📡 API Endpoints

- `GET /` - Informações da API
- `GET /scores` - Obter todas as pontuações
- `POST /scores` - Adicionar nova pontuação
- `GET /scores/top/:limit` - Obter top N pontuações
- `DELETE /scores` - Limpar todas as pontuações
- `GET /health` - Status da API

### Exemplo de uso da API:

```javascript
// Obter pontuações
fetch('http://localhost:3000/scores')
  .then(response => response.json())
  .then(scores => console.log(scores));

// Salvar nova pontuação
fetch('http://localhost:3000/scores', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Player',
    score: 1500
  })
});
```

## 🛠️ Tecnologias utilizadas

### Frontend:
- HTML5 Canvas
- CSS3 (Flexbox, Grid, Animations)
- JavaScript ES6+ (Classes, Async/Await, Fetch API)

### Backend:
- Node.js
- Express.js
- CORS
- File System (para armazenamento)

## 📁 Estrutura do projeto

```
tetris-game/
├── frontend/
│   ├── index.html      # Página principal
│   ├── style.css       # Estilos do jogo
│   └── script.js       # Lógica do jogo
├── backend/
│   ├── server.js       # Servidor Express
│   ├── package.json    # Dependências
│   └── scores.json     # Pontuações (criado automaticamente)
└── README.md           # Este arquivo
```

## 🎨 Funcionalidades implementadas

- ✅ Todas as 7 peças clássicas do Tetris (I, O, T, S, Z, J, L)
- ✅ Rotação de peças
- ✅ Detecção de colisão
- ✅ Limpeza de linhas completas
- ✅ Sistema de pontuação progressiva
- ✅ Aumento de velocidade por nível
- ✅ Visualização da próxima peça
- ✅ Pausa/Resume
- ✅ Game Over e Restart
- ✅ Ranking de pontuações
- ✅ Design responsivo
- ✅ Controles móveis
- ✅ Backend para persistência de dados

## 🔧 Configurações

### Ajustar velocidade inicial:
No arquivo `script.js`, modifique a propriedade `dropInterval`:

```javascript
this.dropInterval = 1000; // 1000ms = 1 segundo
```

### Alterar tamanho do tabuleiro:
```javascript
this.BOARD_WIDTH = 10;   // Largura em blocos
this.BOARD_HEIGHT = 20;  // Altura em blocos
```

### Modificar porta do servidor:
No arquivo `server.js`:
```javascript
const PORT = 3000; // Altere para a porta desejada
```

## 📱 Responsividade

O jogo se adapta automaticamente a diferentes tamanhos de tela:
- **Desktop**: Controles por teclado
- **Tablet**: Interface adaptada  
- **Mobile**: Botões touch na tela

## 🐛 Possíveis problemas

### CORS Error:
Se houver erro de CORS, certifique-se de que:
1. O backend está rodando
2. A URL no frontend está correta
3. O servidor permite requisições do frontend

### Backend não conecta:
- Verifique se o Node.js está instalado
- Execute `npm install` na pasta backend
- Certifique-se de que a porta 3000 não está sendo usada

## 🚀 Melhorias futuras

- [ ] Multiplayer online
- [ ] Mais efeitos sonoros
- [ ] Diferentes temas visuais
- [ ] Estatísticas detalhadas
- [ ] Sistema de usuários
- [ ] Torneios e desafios

## 👨‍💻 Desenvolvido por

Este projeto foi desenvolvido como uma réplica moderna do clássico jogo Tetris, combinando tecnologias web modernas com uma experiência de jogo fluida e responsiva.