const receitas = require('../model/receitaMemoria');

exports.tela_nova = async function(req, res) {
    let contexto = {
        titulo_pagina: "Nova Receita",
        paginaAtual: 'nova'
    };
    res.render('novaReceita', contexto);
}

exports.criar = async function(req, res) {
    const { titulo, ingredientes, modoPreparo, tempoPreparo } = req.body;
    await receitas.cria(titulo, ingredientes, modoPreparo, parseInt(tempoPreparo));
    res.redirect('/');
}

exports.consultar = async function(req, res) {
    const receita = await receitas.consulta(req.params.id);
    let contexto = {
        titulo_pagina: "Consulta Receita",
        receita: receita
    };
    res.render('consultaReceita', contexto);
}

exports.tela_altera = async function(req, res) {
    const receita = await receitas.consulta(req.params.id);
    let contexto = {
        titulo_pagina: "Altera Receita",
        receita: receita,
        paginaAtual: 'alterar'
    };
    res.render('alteraReceita', contexto);
}

exports.alterar = async function(req, res) {
    const { titulo, ingredientes, modoPreparo, tempoPreparo } = req.body;
    await receitas.atualiza(req.params.id, titulo, ingredientes, modoPreparo, parseInt(tempoPreparo));
    res.redirect('/');
}

exports.excluir = async function(req, res) {
    await receitas.deleta(req.params.id);
    res.redirect('/');
}

exports.tela_pesquisa = async function(req, res) {
    const termo = req.query.termo;
    let resultados = [];

    if (termo) {
        resultados = await receitas.pesquisa(termo);
    }

    let contexto = {
        titulo_pagina: "Pesquisa de Receitas",
        termo: termo,
        resultados: resultados,
        paginaAtual: 'pesquisa'
    };
    res.render('pesquisaReceita', contexto);
}
