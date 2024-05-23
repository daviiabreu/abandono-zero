/**
 * UserForm.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {
  tableName: 'userForms',
  attributes: {
    idUsers: {
      model: 'User',
      required: true
    },
    age: {
      type: 'number',
    },
    gender: {
      type: 'string',
      maxLength: 10
    },
    education: {
      type: 'string',
      maxLength: 100,
    },
    homeType: {
      type: 'string',
      maxLength: 20,
    },
    family: {
      type: 'string',
      maxLength: 100,
    },
    familyIncome: {
      type: 'number'
    },
    homeMembers: {
      type: 'number'
    },
    country: {
      type: 'string',
      maxLength: 50,
    },
    state: {
      type: 'string',
      maxLength: 255,
    },
    city: {
      type: 'string',
      maxLength: 255,
    },
    neighborhood: {
      type: 'string',
      maxLength: 255,
    },
  },
};