/**
 * HasDogFormsController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

const { create } = require("sails-postgresql");

module.exports = {
    
    create : async function(req, res){
        HasDogForm.create(req.body).fetch().exec(function (err){
            if (err) return (err)
            return res.json({message: "HasDogForm created successfully"})
        })
    },
    getAll: async function(req, res){
        HasDogForm.find().exec(function(err, hasDogForms){
            if (err) return res.serverError(err);
            return res.json(hasDogForms);
        })
    },
    getById: async function (req, res) {
        HasDogForm.findOne({id: req.paramns.id}).exec(function (err, hasDogForm){
            if (err) return res.serverError(err);
            if (!hasDogForm) return res.notFound();
            return res.json(hasDogForm)
        })
    },
    update: async function (req, res) {
        HasDogForm.update({ id: re.params.id}, req.body).exec(function (err){
            if(err) return res.serverError(err);
            return res.json({message: "HasDogForm updated successufully"})
        })
    },
};

