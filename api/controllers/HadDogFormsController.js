/**
 * HadDogFormsController.js
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  
    create: async (req, res) => {
        try {
          const hadDogForm = await HadDogForm.create(req.body).fetch();
          return res.json(hadDogForm);
        } catch (err) {
          return res.serverError(err);
        }
      },

      getById: async function (req, res) {
        HadDogForm.findOne({id: req.paramns.id}).exec(function (err, hadDogForm){
            if (err) return res.serverError(err);
            if (!hadDogForm) return res.notFound();
            return res.json(hadDogForm)
        })
    },
    update: async function (req, res) {
        HadDogForm.update({ id: re.params.id}, req.body).exec(function (err){
            if(err) return res.serverError(err);
            return res.json({message: "HadDogForm updated successufully"})
        })
    },

    getAll: async function(req, res){
      HadDogForm.find().exec(function(err, hadDogForm){
          if (err) return res.serverError(err);
          return res.json(hadDorgForm);
      })
    },
};

