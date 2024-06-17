module.exports = {
  
    create: async function (req, res) {
      try {
          const phoneNumber = req.body.phone;
          console.log(phoneNumber);
          // Invocar o helper para formatar o número de telefone
          const formattedNumber = await sails.helpers.formatNumber.with({
              phoneNumber: phoneNumber
          });

          // Atualizar o corpo da solicitação com o número de telefone formatado
          req.body.phone = formattedNumber;
          const jwt = req.headers.authorization;
          const userId = await sails.helpers.getUserId(jwt);
          req.body.id_user = userId;

          // Criar o contato com o número de telefone formatado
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
    }
};

