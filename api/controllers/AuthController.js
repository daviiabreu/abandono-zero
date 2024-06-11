
require('../services/firebase');
const auth = require('firebase/auth');
const { default: firebase } = require('firebase/compat/app');



module.exports = {
    emailLogin: async function (req, res){
        let emailAddress = req.body.emailAddress;
        let password = req.body.password
        console.log(emailAddress)
        console.log(password)

        try {
            const result = await auth.signInWithEmailAndPassword(auth.getAuth(), emailAddress, password);
            const idToken = result._tokenResponse.idToken;
            return res.json(idToken);
        } 
        catch(err) {
            console.log(err);
            return res.status(500).json({err: err.message});
        }

    },

    emailCadastro: async function (req, res){
        let emailAddress = req.body.emailAddress;
        let password = req.body.password;
    
        try{
          const result = await auth.createUserWithEmailAndPassword(auth.getAuth(),emailAddress, password);
          const idToken = result._tokenResponse.idToken;
    
          return res.json(idToken);
        } catch(erro){
          console.log(erro);
          return res.status(500).json({erro: erro.message});
        }
    },

    forgotPassword: async function (req, res){
        const authorization = auth.getAuth();
        auth.sendPasswordResetEmail(authorization, req.body.email)
        .then(() => {
            console.log("Email Sent!");
        })
        .catch((error) => {
            console.log(`${error.code}: ${error.message}`);
        })
    },

    verifyLogin: async function(req, res){
        const token = req.body.token;
        try {
            const id = await sails.helpers.getUserId(token);
            if (!id) {
                return res.sendStatus(403);
            }
            return res.json({ userId: id });
        } catch (error) {
            return res.sendStatus(403);
        }
    }
    
};
  


