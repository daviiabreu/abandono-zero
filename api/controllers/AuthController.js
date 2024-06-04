/**
 * AuthController
 *
 * @description :: Server-side actions for handling incoming requests.
 * @help        :: See https://sailsjs.com/docs/concepts/actions
 */

require('../services/firebase');
const auth = require('firebase/auth');
const { default: firebase } = require('firebase/compat/app');

module.exports = {
    emailLogin: async function (req, res){
        let emailAddress = req.body.emailAddress;
        let password = req.body.password;

        try {
            const result = await auth.signInWithEmailAndPassword(auth.getAuth(), emailAddress, password);
            const user = result.user;
            console.log(user);
            return res.json({user})
        } 
        catch(err) {
            console.log(err);
            return res.status(500).json({err: err.message})
        }

    },

    emailCadastro: async function (req, res){
        let emailAddress = req.body.emailAddress;
        let password = req.body.password;
    
        try{
          const result = await auth.createUserWithEmailAndPassword(auth.getAuth(),emailAddress, password);
          const user = result.user;
    
          return res.json({user});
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
        

    }
    
};
  


