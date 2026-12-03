// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO PET
const petControllers = require("../controllers/petControllers.js")

// ROTAS DOS PETS

// CRUD
// MOSTRA A PÁGINA DE CRIAR PET
router.get("/cadastrar", (req, res) => {
    res.render("pets/cadastrar")
})

// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastrar", petControllers.criar)

// MOSTRA A PÁGINA DE EDITAR PET
router.get("/editar/:id", petControllers.renderizarEditar)
router.post("/editar/:id", petControllers.editar)

// MOSTRA A PÁGINA DE LISTAR PETS
router.get("/listar", petControllers.listar)
router.get("/", petControllers.listar)

// ROTA DE DELETAR UM PET
router.post("/deletar/:id", petControllers.deletar)

// EXPORTAR O ROUTER
module.exports = router