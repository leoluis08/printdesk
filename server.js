const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Permite que o servidor entenda dados enviados em formato JSON
app.use(express.json());

// Serve os arquivos da nossa interface (HTML) automaticamente
app.use(express.static(__dirname));

const caminhoBanco = path.join(__dirname, 'chamados.json');

// ROTA 1: Ler os chamados salvos no arquivo JSON do computador
app.get('/api/chamados', (req, res) => {
    if (!fs.existsSync(caminhoBanco)) {
        return res.json([]); // Se o arquivo não existir ainda, devolve uma lista vazia
    }
    const dados = fs.readFileSync(caminhoBanco, 'utf-8');
    res.json(JSON.parse(dados || '[]'));
});

// ROTA 2: Receber um chamado novo do celular/computador e salvar no arquivo JSON
app.post('/api/chamados', (req, res) => {
    const novoChamado = req.body;
    let chamados = [];

    if (fs.existsSync(caminhoBanco)) {
        const dados = fs.readFileSync(caminhoBanco, 'utf-8');
        chamados = JSON.parse(dados || '[]');
    }

    chamados.push(novoChamado); // Adiciona o novo chamado na lista

    // Grava de volta no disco rígido do computador
    fs.writeFileSync(caminhoBanco, JSON.stringify(chamados, null, 2), 'utf-8');
    
    res.status(201).json({ mensagem: "Chamado salvo com sucesso no servidor!" });
});

// Inicializa o servidor para rodar e escutar na rede
app.listen(PORT, '0.0.0.0', () => {
    console.log(`===================================================`);
    console.log(`🚀 SERVIDOR PRINTDESK ATIVO E RODANDO!`);
    console.log(`💻 No computador acesse: http://localhost:${PORT}`);
    console.log(`📱 No celular use o seu IP na porta :${PORT}`);
    console.log(`===================================================`);
});