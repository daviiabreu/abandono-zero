  /**
   * DontWantFormsController
   *
   * @description :: Server-side actions for handling incoming requests.
   * @help        :: See https://sailsjs.com/docs/concepts/actions
   */

  module.exports = {
    create: async (req, res) => {
      try {
        // if (req.body.why) {
        //   req.body.why = await sails.helpers.toLowerCase(req.body.why);
        // }      
        const jwt = req.headers.authorization;
        req.body.id_user = await sails.helpers.getUserId(jwt);

        sails.log(req.body);

        const dontWantForm = await DontWantForm.create(req.body)/*.fetch()*/;
        return res.json(dontWantForm);

      } catch (err) {
        return res.serverError(err);
      }
    },

    getAll: async function (req, res) {
      try {
        const dontWantForms = await DontWantForm.find();
        return res.view("dontwantforms/list", { dontWantForms });
      } catch (err) {
        return res.serverError(err);
      }
    },

    update: async function (req, res) {
      try {
        if (req.body.reason) {
          req.body.reason = await sails.helpers.toLowerCase(req.body.reason);
        }

        await DontWantForm.update({ id: req.params.id }, req.body);
        return res.json({ message: "DontWantForm updated successfully" });
      } catch (err) {
        return res.serverError(err);
      }
    },
  };
