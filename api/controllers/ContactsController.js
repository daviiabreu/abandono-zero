/**
 * ContractsController.js
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

module.exports = {
  
    create: async function (req, res) {
        try {
          const contact = await Contact.create(req.body).fetch();
          return res.json(contact);
        } catch (err) {
          return res.serverError(err);
        }
    },
    list: async (req, res) => {
        const contact = await Contact.find();
        return res.json(contact);
    },
    getById: async function (req,res) {
        Contact.findOne({ id: req.params.id }).exec(function (err, contact){
            if (err) return res.serverError(err);
            if (!contact) return res.notFound();
            return res.json(contact);
        });
    
    },
    
    update: async function (req, res) {
        User.update({ password: req.params.password}, req.body).exec(function (err) {
            if (err) return res.serverError(err);
            return res.json({ message: "Senha atualizada"});
        });
    },
    formatPhoneNumber: async function (req, res) {
        try {
          // Supondo que o número de telefone seja passado como um parâmetro da solicitação
          const phoneNumber = req.param('phoneNumber');
    
          // Invocar o helper
          const formattedNumber = await sails.helpers.formatPhoneNumber.with({
            phoneNumber: phoneNumber
          });
    
          return res.json({ formattedNumber: formattedNumber });
        } catch (err) {
          return res.serverError(err.message);
        }
      }

    


};

