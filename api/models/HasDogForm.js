/**
 * Has_dog_form.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    id_user: {
      model: 'User',
      required: true
    },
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
      type: 'boolean',
    },
    how_long: {
      type: 'number',
    },
    is_first: {
      type: 'boolean',
    },
    id_other_pets: {
      model: 'OtherPet',
      required: true
    },
    dog_age: {
      type: 'number',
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
      type: 'boolean'
    },
    age_got: {
      type: 'number'
    },
    dog_personality: {
      type: 'string'
    },
    id_why_dog: {
      model: 'WhyDog',
    },
    good_caracteristics: {
      type: 'string',
    },
    involved_people: {
      type: 'string',
    },
    have_dog_cant_keep: {
      type: 'boolean',
    },
    cant_keep_description: {
      type: 'string',
    },
    veterinary_last_years: {
      type: 'number',
    },
    about: {
      type: 'string'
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

