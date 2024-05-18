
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
        return res.json(user);
    },
    getById: async function (req,res) {
        User.findOne({ id: req.params.id }).exec(function (err, user){
            if (err) return res.serverError(err);
            if (!user) return res.notFound();
            return res.json(user);
        });
    },
    updatePhone: async function (req, res) {
        try {
            // Pega o ID do usuário e a vova senha a partir dos parâmetros da requisição
            const userId = req.param('id');
            const newPhone = req.param('phone');
      
            // Valida se ambos os parâmetros foram fornecidos
            if (!userId || !newPassword) {
              return res.badRequest({ error: 'ID de usuário e novo número são necessários.' });
            }
      
            // Atualiza a senha do usuário
            const updatedUser = await User.updateOne({ id: userId }).set({ phone: newPhone });
      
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


