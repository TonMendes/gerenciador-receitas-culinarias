var express = require('express');
var router = express.Router();
var controllerReceita = require('../controller/controllerReceita');

router.get('/nova', controllerReceita.tela_nova);
router.post('/nova', controllerReceita.criar);
router.get('/consulta/:id', controllerReceita.consultar);
router.get('/altera/:id', controllerReceita.tela_altera);
router.post('/altera/:id', controllerReceita.alterar);
router.get('/exclui/:id', controllerReceita.excluir);
router.get('/pesquisa', controllerReceita.tela_pesquisa);

module.exports = router;
