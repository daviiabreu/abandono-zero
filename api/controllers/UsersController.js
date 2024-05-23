<<<<<<< HEAD
/**
 * UsersController.js
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

=======
>>>>>>> 9586ef24fb7cfc69eae3db7e04f2e083ca10c986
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
    try {
      const users = await User.find();
      return res.json(users);
    } catch (err) {
      return res.serverError(err);
    }
  },
  getById: async function (req, res) {
    try {
      const user = await User.findOne({ id: req.params.id });
      if (!user) {
        return res.notFound({ error: 'Usuário não encontrado.' });
      }
      return res.json(user);
    } catch (err) {
      return res.serverError(err);
    }
  },
  updatePhone: async function (req, res) {
    try {
      // Pega o ID do usuário e o novo número a partir dos parâmetros da requisição
      const userId = req.param('id');
      const newPhone = req.param('phone');

      // Valida se ambos os parâmetros foram fornecidos
      if (!userId || !newPhone) {
        return res.badRequest({ error: 'ID de usuário e novo número são necessários.' });
      }

      // Atualiza o número do usuário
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