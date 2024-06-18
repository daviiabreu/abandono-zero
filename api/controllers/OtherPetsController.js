module.exports = {

    create: async function (req, res) {
        try {
            const userId = await sails.helpers.getUserId(req.headers.authorization);
            req.body.id_user = userId;
            const otherPet = await OtherPet.create(req.body).fetch(); // Corrigido
            return res.json(otherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    list: async function (req, res) {
        try {
            const otherPet = await OtherPet.find();
            return res.json(otherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    getById: async function (req, res) {
        try {
            const otherPet = await OtherPet.findOne({ id: req.params.id }); // Corrigido
            if (!otherPet) return res.notFound();
            return res.json(otherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    update: async function (req, res) {
        try {
            const updatedOtherPet = await OtherPet.updateOne({ id: req.params.id }).set(req.body); // Corrigido
            if (!updatedOtherPet) return res.notFound();
            return res.json(updatedOtherPet);
        } catch (err) {
            return res.serverError(err);
        }
    },

    delete: async function (req, res) {
        try {
            const deletedOtherPet = await OtherPet.destroyOne({ id: req.params.id }); // Corrigido
            if (!deletedOtherPet) return res.notFound();
            return res.json({ message: "OtherPet entry deleted successfully" }); // Corrigido
        } catch (err) {
            return res.serverError(err);
        }
    }
};
