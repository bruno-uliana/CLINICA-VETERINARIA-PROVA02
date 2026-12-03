// IMPORTAÇÃO DO MODEL
const petModels = require("../models/petModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {

    // CRUD
    // CREATE
    criar: async (req, res) => {
        try {
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, especie, raca, dt_nascimento, tutor } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await petModels.criarPet(nome, especie, raca, dt_nascimento, tutor)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE PETS
            res.redirect("/pets")
        }
        catch (erro) {
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)

            // RENDERIZA A PÁGINA DE ERRO
            res.render("erro", { erro, mensagem: "Erro ao criar o pet" })
        }
    },

    // READ
    listar: async (req, res) => {
        try {
            // EXECUTA O MODEL
            const listaPets = await petModels.listarPets()

            // RENDERIZA A TELA DE LISTA, PASSANDO O QUE O MODEL RETORNOU
            res.render("pets/listar", { listaPets })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao listar os pets" })
        }
    },

    // DELETE
    deletar: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // MANDA PRO MODEL O ID PRA ELE FAZER O SERVIÇO
            await petModels.deletarPet(idDaUrl)

            // REDIRECIONA PRA LISTA DE PETS
            res.redirect("/pets")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao deletar o pet" })
        }
    },

    // EDITAR
    renderizarEditar: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // CHAMA O MODEL PARA COLETAR AS INFORMAÇÕES DO PET
            const petEditado = await petModels.buscarPorId(idDaUrl)

            // RENDERIZA A PÁGINA DE EDITAR, PASSANDO AS INFORMAÇÕES DO PET
            res.render("pets/editar", { petEditado })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao buscar o pet" })
        }
    },

    editar: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, especie, raca, dt_nascimento, tutor } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await petModels.atualizarPet(idDaUrl, nome, especie, raca, dt_nascimento, tutor)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE PETS
            res.redirect("/pets")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", { erro, mensagem: "Erro ao editar o pet" })
        }
    }
}