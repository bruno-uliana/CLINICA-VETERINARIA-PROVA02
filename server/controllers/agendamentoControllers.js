// IMPORTAÇÃO DO MODEL
const agendamentoModels = require("../models/agendamentoModels.js")

// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {

    // CRUD
    // CREATE
    criar: async (req, res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { dt_agendamento, pet } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await agendamentoModels.criarAgendamento(dt_agendamento, pet)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE AGENDAMENTOS
            res.redirect("/agendamentos")
        }
        catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar o agendamento"} )
        }
    },
    // READ
    listar: async (req,res) => {
        try{
            // executa o model
            const listaAgendamentos = await agendamentoModels.listarAgendamentos()
            // renderiza a tela de lista, passando o que o model te mandou
            res.render('agendamentos/listar', { listaAgendamentos })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao listar os agendamentos"})
        }
    },

    // DELETE
    deletar: async (req, res) => {
         try {
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
            const idDaUrl = req.params.id

            // MANDA PRO MODEL O ID PRA ELE FAZER O SERVIÇO
            await agendamentoModels.deletarAgendamento(idDaUrl)

            // REDIRECIONA PRA LISTA DE AGENDAMENTOS
            res.redirect("/agendamentos")
         }
         catch (erro) {
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao deletar o agendamento"})
         }
    },
    // EDITAR
    renderizarEditar: async (req,res) => {
        try{
        // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
        const idDaUrl = req.params.id

        // CHAMA O MODEL, PARA COLETAR AS INFORMAÇÕES DO AGENDAMENTO
        const agendamentoEditado = await agendamentoModels.buscarPorId(idDaUrl)

        // RENDERIZA A PÁGINA DE EDITAR, PASSANDO AS INFORMAÇÕES DO AGENDAMENTO
        res.render("agendamentos/editar", { agendamentoEditado })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao buscar o agendamento"})
        }
    },
    editar: async (req,res) => {
        try{
        // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS
        const idDaUrl = req.params.id

        // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
        const { dt_agendamento, pet } = req.body

        // PASSA AS INFORMAÇÕES PRO MODEL
        await agendamentoModels.atualizarAgendamento(idDaUrl, dt_agendamento, pet)

        // REDIRECIONA PARA A PÁGINA DE LISTA DE AGENDAMENTOS
        res.redirect("/agendamentos")
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao editar o agendamento"})
        }
    }
}