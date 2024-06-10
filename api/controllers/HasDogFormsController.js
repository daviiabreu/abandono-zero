/**
 * HasDogFormsController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

// Importar o modelo HasDogForm
const HasDogForm = require("../models/HasDogForm");

module.exports = {

    create: async function(req, res) {
        try {
            const jwt = req.headers.authorization;
            const userId = await sails.helpers.getUserId(jwt);
            req.body.user_id = userId;
            // Usar await com a função create() retorna uma Promise que pode ser aguardada
            const hasDogForm = await HasDogForm.create(req.body).fetch();
            return res.json({ message: "HasDogForm created successfully", data: hasDogForm });
        } catch (err) {
            // Se houver um erro, retornar uma resposta de erro
            return res.serverError(err);
        }

    },

    getAll: async function(req, res) {
        try {
            // Usar await com a função find() retorna uma Promise que pode ser aguardada
            const hasDogForms = await HasDogForm.find();
            return res.json(hasDogForms);
        } catch (err) {
            // Se houver um erro, retornar uma resposta de erro
            return res.serverError(err);
        }
    },

    getById: async function(req, res) {
        try {
            // Usar await com a função findOne() retorna uma Promise que pode ser aguardada
            const hasDogForm = await HasDogForm.findOne({ id: req.params.id });
            if (!hasDogForm) {
                // Se não encontrar o formulário, retornar uma resposta 404 (não encontrado)
                return res.notFound();
            }
            return res.json(hasDogForm);
        } catch (err) {
            // Se houver um erro, retornar uma resposta de erro
            return res.serverError(err);
        }
    },

    update: async function(req, res) {
        try {
            // Usar await com a função updateOne() retorna uma Promise que pode ser aguardada
            const updatedHasDogForm = await HasDogForm.updateOne({ id: req.params.id }).set(req.body);
            if (!updatedHasDogForm) {
                // Se não encontrar o formulário para atualizar, retornar uma resposta 404 (não encontrado)
                return res.notFound();
            }
            return res.json({ message: "HasDogForm updated successfully", data: updatedHasDogForm });
        } catch (err) {
            // Se houver um erro, retornar uma resposta de erro
            return res.serverError(err);
        }
    }
};
