const receitas = require('../model/receitaMemoria');

exports.tela_principal = async function(req, res) {
    let contexto = {
        titulo_pagina: "Sistema de Receitas",
        receitas: await receitas.lista(),
        paginaAtual: 'principal'
    };
    res.render('index', contexto);
}

exports.tela_sobre = async function(req, res) {
    let contexto = {
        titulo_pagina: "Sobre o Sistema de Receitas",
        paginaAtual: 'sobre'
    };
    res.render('sobre', contexto);
}
