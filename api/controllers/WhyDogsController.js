/**
 * WhyDogController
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
            const whyDog = await WhyDog.create(req.body).fetch();
            return res.json(whyDog);
        } catch (err) {
            return res.serverError(err);
        }
    },

    list: async function (req, res) {
        try {
            const whyDog = await WhyDog.find();
            return res.json(whyDog);
        } catch (err) {
            return res.serverError(err);
        }
    },

    getById: async function (req, res) {
        try {
            const whyDog = await WhyDog.findOne({ id: req.params.id });
            if (!whyDog) return res.notFound();
            return res.json(whyDog);
        } catch (err) {
            return res.serverError(err);
        }
    },

    update: async function (req, res) {
        try {
            const updatedWhyDog = await WhyDog.updateOne({ id: req.params.id }).set(req.body);
            if (!updatedWhyDog) return res.notFound();
            return res.json(updatedWhyDog);
        } catch (err) {
            return res.serverError(err);
        }
    },

    delete: async function (req, res) {
        try {
            const deletedWhyDog = await WhyDog.destroyOne({ id: req.params.id });
            if (!deletedWhyDog) return res.notFound();
            return res.json({ message: "Why_dog entry deleted successfully" });
        } catch (err) {
            return res.serverError(err);
        }
    }
};
