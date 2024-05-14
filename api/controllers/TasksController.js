/**
 * TasksController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  create: async function(req, res){
    Task.create(req.body).fecth().exec(function (err){
        if (err) return (err)
        return res.json({message: "Task created successfully"})
    })
  },
  getAll: async function(req, res){
    Task.find().exec(function(err, tasks){
        if (err) return res.serverError(err);
        return res.json(tasks);
    })
  },
  getById: async function (req, res) {
    Task.findOne({id: req.paramns.id}).exec(function (err, tasks){
        if (err) return res.serverError(err);
        if (!task) return res.notFound();
        return res.json(task)
    })
  },
  update: async function (req, res) {
    Task.update({ id: re.params.id}, req.body).exec(function (err){
        if(err) return res.serverError(err);
        return res.json({message: "task updated successufully"})
    })
  },
  delete: async function (req, res){
    Task.destroy({ id: req.params.id}).exec(function (err){
        if (err) return res.serverError(err);
        return res.json({ message: "Task deleted successufully"})
    })
  },

};

