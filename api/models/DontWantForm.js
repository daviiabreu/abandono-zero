/**
 * DontWantForm.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  tableName: 'dont_want_forms',

  attributes: {
    id: {
      type: 'string',
      columnName: 'id',
      required: true,
      unique: true
    },
    id_users: {
      model: 'User',
    },
    why: {
      type: 'string',
    },

  },

  beforeCreate: async (values, proceed) => {
    values.id = uuuidv4();
    return proceed();
  }

};