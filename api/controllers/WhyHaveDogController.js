/**
 * WhyHaveDogController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
    create: async (req, res) => {
      try {
        const hero = await WhyHaveDog.create(req.body).fetch();
        return res.json(WhyHaveDog);
      } catch (err) {
        return res.serverError(err);
      }
    },

    getAll: async function(req, res){
      WhyHaveDog.find().exec(function(err, tables){
        if (err) return res.serverError(err);
        return res.json(tables);
      })
    },
};

