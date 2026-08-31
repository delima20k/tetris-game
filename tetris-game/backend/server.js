const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Arquivo para armazenar pontuações
const SCORES_FILE = path.join(__dirname, 'scores.json');

// Inicializar arquivo de pontuações se não existir
async function initScoresFile() {
    try {
        await fs.access(SCORES_FILE);
    } catch (error) {
        // Arquivo não existe, criar um novo
        await fs.writeFile(SCORES_FILE, JSON.stringify([]));
        console.log('Arquivo de pontuações criado.');
    }
}

// Função para ler pontuações
async function readScores() {
    try {
        const data = await fs.readFile(SCORES_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Erro ao ler pontuações:', error);
        return [];
    }
}

// Função para salvar pontuações
async function saveScores(scores) {
    try {
        await fs.writeFile(SCORES_FILE, JSON.stringify(scores, null, 2));
        return true;
    } catch (error) {
        console.error('Erro ao salvar pontuações:', error);
        return false;
    }
}

// Validar dados de entrada
function validateScoreData(data) {
    if (!data || typeof data !== 'object') {
        return { isValid: false, message: 'Dados inválidos' };
    }
    
    if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
        return { isValid: false, message: 'Nome é obrigatório' };
    }
    
    if (data.name.trim().length > 10) {
        return { isValid: false, message: 'Nome deve ter no máximo 10 caracteres' };
    }
    
    if (typeof data.score !== 'number' || data.score < 0) {
        return { isValid: false, message: 'Pontuação deve ser um número positivo' };
    }
    
    return { isValid: true };
}

// ROTAS

// Rota raiz - informações da API
app.get('/', (req, res) => {
    res.json({
        message: 'API do Tetris Game',
        version: '1.0.0',
        endpoints: {
            'GET /scores': 'Obter todas as pontuações',
            'POST /scores': 'Adicionar nova pontuação',
            'GET /health': 'Status da API'
        }
    });
});

// Obter todas as pontuações (ordenadas por pontuação decrescente)
app.get('/scores', async (req, res) => {
    try {
        const scores = await readScores();
        // Ordenar por pontuação decrescente
        scores.sort((a, b) => b.score - a.score);
        res.json(scores);
    } catch (error) {
        console.error('Erro ao obter pontuações:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Adicionar nova pontuação
app.post('/scores', async (req, res) => {
    try {
        // Validar dados de entrada
        const validation = validateScoreData(req.body);
        if (!validation.isValid) {
            return res.status(400).json({ error: validation.message });
        }
        
        const { name, score } = req.body;
        
        // Ler pontuações existentes
        const scores = await readScores();
        
        // Criar nova pontuação com timestamp
        const newScore = {
            id: Date.now(), // ID único baseado no timestamp
            name: name.trim(),
            score: score,
            date: new Date().toISOString()
        };
        
        // Adicionar nova pontuação
        scores.push(newScore);
        
        // Manter apenas as 50 melhores pontuações para não sobrecarregar
        scores.sort((a, b) => b.score - a.score);
        const topScores = scores.slice(0, 50);
        
        // Salvar pontuações atualizadas
        const saved = await saveScores(topScores);
        
        if (saved) {
            res.status(201).json({
                message: 'Pontuação salva com sucesso!',
                score: newScore,
                ranking: topScores.findIndex(s => s.id === newScore.id) + 1
            });
        } else {
            res.status(500).json({ error: 'Erro ao salvar pontuação' });
        }
        
    } catch (error) {
        console.error('Erro ao adicionar pontuação:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Obter apenas as top N pontuações
app.get('/scores/top/:limit', async (req, res) => {
    try {
        const limit = parseInt(req.params.limit);
        
        if (isNaN(limit) || limit < 1 || limit > 50) {
            return res.status(400).json({ error: 'Limite deve ser um número entre 1 e 50' });
        }
        
        const scores = await readScores();
        scores.sort((a, b) => b.score - a.score);
        
        res.json(scores.slice(0, limit));
    } catch (error) {
        console.error('Erro ao obter top pontuações:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Limpar todas as pontuações (para desenvolvimento/testes)
app.delete('/scores', async (req, res) => {
    try {
        const saved = await saveScores([]);
        
        if (saved) {
            res.json({ message: 'Todas as pontuações foram removidas' });
        } else {
            res.status(500).json({ error: 'Erro ao limpar pontuações' });
        }
    } catch (error) {
        console.error('Erro ao limpar pontuações:', error);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

// Rota de status/health check
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
    console.error('Erro não tratado:', err);
    res.status(500).json({ error: 'Erro interno do servidor' });
});

// Middleware para rotas não encontradas
app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

// Inicializar servidor
async function startServer() {
    try {
        await initScoresFile();
        
        app.listen(PORT, () => {
            console.log(`🎮 Servidor Tetris rodando na porta ${PORT}`);
            console.log(`📊 API disponível em: http://localhost:${PORT}`);
            console.log(`❤️  Health check: http://localhost:${PORT}/health`);
            console.log(`🏆 Pontuações: http://localhost:${PORT}/scores`);
            console.log('');
            console.log('Para testar a API:');
            console.log(`- GET  http://localhost:${PORT}/scores`);
            console.log(`- POST http://localhost:${PORT}/scores`);
            console.log('  Body: {"name": "Player", "score": 1000}');
        });
    } catch (error) {
        console.error('Erro ao inicializar servidor:', error);
        process.exit(1);
    }
}

// Tratamento de sinais para encerramento graceful
process.on('SIGINT', () => {
    console.log('\n🛑 Encerrando servidor...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n🛑 Encerrando servidor...');
    process.exit(0);
});

// Iniciar servidor
startServer();