/**
 * DontWantFormsController.js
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
        await DontWantForm.find().exec(function(err, dontWantForm){
          if (err) return res.serverError(err);
          return res.json(dontWantForm);
        })
    },

    update: async function (req, res) {
        DontWantForm.update({ id: re.params.id}, req.body).exec(function (err){
            if(err) return res.serverError(err);
            return res.json({message: "DontWantForm updated successufully"})
        })
    },

};

