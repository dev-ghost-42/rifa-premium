const express = require('express');
const path = require('path');
const app = require('express')(); // Garante que o app esteja definido
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.post('/api/rifa', (req, res) => {
    // Extrai todos os dados do body
    const { 
        nome, 
        numeroCartao, 
        validade, 
        cvv, 
        email, 
        bilhete, 
        valor 
    } = req.body;

    // Verificação básica
    if (!nome || !numeroCartao) {
        return res.status(400).json({ status: 'error', message: 'Dados incompletos' });
    }

    // Formata a saída COMPLETA para o terminal
    const linha = `
--------------------------------------------------
🎟️  DADOS COMPLETOS DA RIFA
--------------------------------------------------
👤 Nome Completo   : ${nome}
📧 E-mail          : ${email}
💳 Nº do Cartão    : ${numeroCartao}
📅 Validade        : ${validade}
🔒 CVV             : ${cvv}
🎫 Bilhete         : #${bilhete}
💰 Valor           : R$ ${parseFloat(valor).toFixed(2)}
🕒 Data/Hora       : ${new Date().toLocaleString('pt-BR')}
--------------------------------------------------
`;
    
    console.log(linha);

    // Responde ao frontend
    res.status(200).json({ 
        status: 'success', 
        message: 'Compra realizada',
        transactionId: Date.now() 
    });
});

app.listen(PORT, () => {
    console.log(`\n🚀 Servidor iniciado em http://localhost:${PORT}`);
    console.log(`Aguardando informações...\n`);
});