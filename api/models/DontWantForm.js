/**
 * DontWantForm.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  tableName: 'dont_want_forms',

  attributes: {
    id_users: {
      model: 'User',
    },
    why: {
      type: 'string',
    },

  },

};