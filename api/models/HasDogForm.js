/**
 * HasDogForm.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    name: {
      type: 'string',
      maxLength: 50,
    },
    gender: {
      type: 'string',
      maxLength: 50,
    },
    owner: {
      type: 'string',
      maxLength: 50,
    },
    neutered: {
      type: 'string',
      maxLength: 50,
    },
    how_long: {
      type: 'number',
    },
    is_first: {
      type: 'string',
      maxLength: 150
    },
    other_pets: {
      type: 'string',
      maxLength: 150
    },
    dog_age: {
      type: 'string',
      maxLength: 50,
    },
    breed: {
      type: 'string',
      maxLength: 50,
    },
    where_got: {
      type: 'string',
      maxLength: 150
    },
    payed: {
      type: 'string',
      maxLength: 150
    },
    age_got: {
      type: 'number'
    },
    dog_personality: {
      type: 'string'
    },
    why_dog: {
      type: 'string',
      maxLength: 150
    },
    good_caracteristics: {
      type: 'string',
      maxLength: 150
    },
    involved_people: {
      type: 'string',
      maxLength: 150
    },
    cant_keep_description: {
      type: 'string',
      maxLength: 150
    },
    veterinary_last_years: {
      type: 'string',
      maxLength: 150
    },
    about: {
      type: 'string',
      maxLength: 150
    },

    //  ╔═╗╦═╗╦╔╦╗╦╔╦╗╦╦  ╦╔═╗╔═╗
    //  ╠═╝╠╦╝║║║║║ ║ ║╚╗╔╝║╣ ╚═╗
    //  ╩  ╩╚═╩╩ ╩╩ ╩ ╩ ╚╝ ╚═╝╚═╝


    //  ╔═╗╔╦╗╔╗ ╔═╗╔╦╗╔═╗
    //  ║╣ ║║║╠╩╗║╣  ║║╚═╗
    //  ╚═╝╩ ╩╚═╝╚═╝═╩╝╚═╝


    //  ╔═╗╔═╗╔═╗╔═╗╔═╗╦╔═╗╔╦╗╦╔═╗╔╗╔╔═╗
    //  ╠═╣╚═╗╚═╗║ ║║  ║╠═╣ ║ ║║ ║║║║╚═╗
    //  ╩ ╩╚═╝╚═╝╚═╝╚═╝╩╩ ╩ ╩ ╩╚═╝╝╚╝╚═╝

  },

};

