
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
        try {
            // Pega o ID do usuário e a vova senha a partir dos parâmetros da requisição
            const userId = req.param('id');
            const newPassword = req.param('password');
      
            // Valida se ambos os parâmetros foram fornecidos
            if (!userId || !newPassword) {
              return res.badRequest({ error: 'ID de usuário e nova senha são necessários.' });
            }
      
            // Atualiza a senha do usuário
            const updatedUser = await User.updateOne({ id: userId }).set({ password: newPassword });
      
            // Se o usuário não for encontrado, retorna um erro
            if (!updatedUser) {
              return res.notFound({ error: 'Usuário não encontrado.' });
            }
      
            // Retorna o usuário atualizado
            return res.json(updatedUser);
      
          } catch (error) {
            return res.serverError(error);
          }
    },

    


};

