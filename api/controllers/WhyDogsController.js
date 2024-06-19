/**
 * WhyDogController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {

    create: async function (req, res) {
        try {
            const userId = await sails.helpers.getUserId(req.headers.authorization);
            req.body.user_id = userId;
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
};
