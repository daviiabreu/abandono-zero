/**
 * DontWantFormsController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
    create: async (req, res) => {
        try {
          const dontWantForm = await DontWantForm.create(req.body).fetch();
          return res.json(dontWantForm);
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

