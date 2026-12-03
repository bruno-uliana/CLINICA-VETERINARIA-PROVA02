
 // IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {

    // CRUD
    // CREATE
    criarPet: async (nome, especie, raca, dt_nascimento, tutor) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `INSERT INTO tb_pets (nome, especie, raca, dt_nascimento, tutor)
             VALUES (?, ?, ?, ?, ?)`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, especie, raca, dt_nascimento, tutor])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },

    // READ
    listarPets: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_pets`

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },

    // UPDATE
    atualizarPet: async (id, nome, especie, raca, dt_nascimento, tutor) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `UPDATE tb_pets
             SET nome = ?, especie = ?, raca = ?, dt_nascimento = ?, tutor = ?
             WHERE id_pet = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, especie, raca, dt_nascimento, tutor, id])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },

    // DELETE
    deletarPet: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `DELETE FROM tb_pets WHERE id_pet = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },

    // EDITAR
    buscarPorId: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_pets WHERE id_pet = ?`

        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    }

}
