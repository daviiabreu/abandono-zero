/**
 * WhyDogController.js
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {

    create: async function (req, res) {
        try {
            const userId = await sails.helpers.getUserId(req.headers.authorization);
            req.body.user_id = userId;
            const otherPet = await OtherPet.create(req.body).fetch();
            return res.json(otherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    list: async function (req, res) {
        try {
            const otherPet = await OtherPet.find();
            return res.json(otherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    getById: async function (req, res) {
        try {
            const otherPet = await otherPet.findOne({ id: req.params.id });
            if (!otherPet) return res.notFound();
            return res.json(otherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    update: async function (req, res) {
        try {
            const updatedOtherPet = await OtherPet.updateOne({ id: req.params.id }).set(req.body);
            if (!updatedOtherPet) return res.notFound();
            return res.json(updatedOtherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    delete: async function (req, res) {
        try {
            const deletedOtherPet = await otherPet.destroyOne({ id: req.params.id });
            if (!deletedOtherPet) return res.notFound();
            return res.json({ message: "Why_dog entry deleted successfully" });
        } catch (err) {
            return res.serverError(err);
        }
    }
};
