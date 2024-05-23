/**
 * UserFormsController.js
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  
  create: async function(req, res) {
    sails.log(req.body)
    try {
      const newUserForm = await UserForm.create(req.body).fetch();
      return res.json({ message: "User form created successfully", userForm: newUserForm });
    } catch (err) {
      return res.serverError(err);
    }
  },

  getAll: async function(req, res) {
    try {
      const userForms = await UserForm.find();
      return res.json(userForms);
    } catch (err) {
      return res.serverError(err);
    }
  },

  getById: async function(req, res) {
    try {
      const userForm = await UserForm.findOne({ id: req.params.id });
      if (!userForm) return res.notFound();
      return res.json(userForm);
    } catch (err) {
      return res.serverError(err);
    }
  },

  update: async function(req, res) {
    try {
      sails.log('Attempting to update user form with ID:', req.params.id);  // Log para depuração
      const updatedUserForm = await UserForm.updateOne({ id: req.params.id }).set(req.body);
      if (!updatedUserForm) {
        console.log('User form not found with ID:', req.params.id);  // Log para depuração
        return res.notFound();
      }
      return res.json({ message: "User form updated successfully", userForm: updatedUserForm });
    } catch (err) {
      console.error('Error updating user form:', err);  // Log para depuração
      return res.serverError(err);
    }
  },
};
