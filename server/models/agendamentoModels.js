// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {

    // CRUD
    // CREATE
    criarAgendamento: async (dt_agendamento, pet) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `INSERT INTO tb_agendamentos (dt_agendamento, pet)
                     VALUES (?, ?)`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [dt_agendamento, pet])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },

    // READ
    listarAgendamentos: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_agendamentos`

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },

    // UPDATE
    atualizarAgendamento: async (id, dt_agendamento, pet) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `UPDATE tb_agendamentos
                     SET dt_agendamento = ?, pet = ?
                     WHERE id_agendamento = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [dt_agendamento, pet, id])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },

    // DELETE
    deletarAgendamento: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `DELETE FROM tb_agendamentos WHERE id_agendamento = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },

    // EDITAR
    buscarPorId: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_agendamentos WHERE id_agendamento = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    },

}