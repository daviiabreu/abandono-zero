/**
 * NeverHadFormsController.js
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {

    create: async function (req, res) {
        try {
            const jwt = req.headers.authorization;
            const userId = await sails.helpers.getUserId(jwt);
            req.body.id_user = userId;
            const neverHadForm = await NeverHadForm.create(req.body)/*.fetch()*/;
            return res.json(neverHadForm);
        } catch (err) {
            return res.serverError(err);
        }
    },

    list: async function (req, res) {
        try {
            const neverHadForm = await NeverHadForm.find();
            return res.json(neverHadForm);
        } catch (err) {
            return res.serverError(err);
        }
    },

    getById: async function (req, res) {
        try {
            const neverHadForm = await NeverHadForm.findOne({ id: req.params.id });
            if (!neverHadForm) return res.notFound();
            return res.json(neverHadForm);
        } catch (err) {
            return res.serverError(err);
        }
    },

    update: async function (req, res) {
        try {
            const updatedNeverHadForm = await NeverHadForm.updateOne({ id: req.params.id })/*.set(req.body)*/;
            if (!updatedNeverHadForm) return res.notFound();
            return res.json(updatedNeverHadForm);
        } catch (err) {
            return res.serverError(err);
        }
    },

    delete: async function (req, res) {
        try {
            const deletedNeverHadForm = await NeverHadForm.destroyOne({ id: req.params.id });
            if (!deletedNeverHadForm) return res.notFound();
            return res.json({ message: "Why_dog entry deleted successfully" });
        } catch (err) {
            return res.serverError(err);
        }
    }
};
