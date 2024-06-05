/**
 * WhyHaveDogController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
    create: async (req, res) => {
      try {
        const userId = await sails.helpers.getUserId(req.headers.authorization);
        req.body.user_id = userId;
        const whyHaveDog = await WhyHaveDog.create(req.body).fetch();
        return res.json(whyHaveDog);
      } catch (err) {
        return res.serverError(err);
      }
    },

    getAll: async function(req, res){
      WhyHaveDog.find().exec(function(err, whyHaveDog){
        if (err) return res.serverError(err);
        return res.json(whyHaveDog);
      })
    },
};

