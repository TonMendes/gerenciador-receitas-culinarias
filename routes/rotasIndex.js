var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex');

router.get('/', controllerIndex.tela_principal);
router.get('/sobre', controllerIndex.tela_sobre);

module.exports = router;
