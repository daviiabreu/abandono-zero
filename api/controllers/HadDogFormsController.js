/**
 * HadDogFormsController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

const HadDogForm = require("../models/HadDogForm");

module.exports = {
    create: async (req, res) => {
        try {
          const hero = await HadDogForm.create(req.body).fetch();
          return res.json(HadDogForm);
        } catch (err) {
          return res.serverError(err);
        }
      },

    getUserForm: async (req, res) => {
        try{
            const query = "SELECT * FROM had_dog_forms WHERE id_user.id = user.id ;"
            const questions = await HadDogForm.getDatastore().sendNativeQuery(query);
            return res.json(questions);
        } catch(err){
            return res.serverError(err);
        }
    },

    getAll: async function(req, res){
      HadDogForm.find().exec(function(err, tables){
          if (err) return res.serverError(err);
          return res.json(tables);
      })
    },
};

