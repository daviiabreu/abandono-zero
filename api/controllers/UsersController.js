
module.exports = {
  
    create: async function (req, res) {
        try {
          const user = await User.create(req.body).fetch();
          return res.json(user);
        } catch (err) {
          return res.serverError(err);
        }
    },
    list: async (req, res) => {
        const user = await User.find();
        return res.json(users);
    },
    getById: async function (req,res) {
        User.findOne({ id: req.params.id }).exec(function (err, user){
            if (err) return res.serverError(err);
            if (!user) return res.notFound();
            return res.json(user);
        });
    },
    updatePassword: async function (req, res) {
        try {
            // Pega o ID do usuário e a vova senha a partir dos parâmetros da requisição
            const userId = req.param('id');
            const newPassword = req.param('password');
      
            // Valida se ambos os parâmetros foram fornecidos
            if (!userId || !newPassword) {
              return res.badRequest({ error: 'ID de usuário e nova senha são necessários.' });
            }
      
            // Atualiza a senha do usuário
            const updatedUser = await User.updateOne({ id: userId })
                                         .set({ password: newPassword });
      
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

    /*updateEmail: async function(req, res) {
      try {
        // Pega o ID do usuário e o novo email a partir dos parâmetros da requisição
        const userId = req.param('id');
        const newEmail = req.param('email');
  
        // Valida se ambos os parâmetros foram fornecidos
        if (!userId || !newEmail) {
          return res.badRequest({ error: 'ID de usuário e novo email são necessários.' });
        }
  
        // Atualiza o email do usuário
        const updatedUser = await User.updateOne({ id: userId })
                                     .set({ email: newEmail });
  
        // Se o usuário não for encontrado, retorna um erro
        if (!updatedUser) {
          return res.notFound({ error: 'Usuário não encontrado.' });
        }
  
        // Retorna o usuário atualizado
        return res.json(updatedUser);
  
      } catch (error) {
        return res.serverError(error);
      }
    },*/
  
  };


