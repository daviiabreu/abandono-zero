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
      required: true,
    },
    name: {
      type: 'string',
      required: true,
      maxLength: 50,
    },
    gender: {
      type: 'string',
      required: true,
      maxLength: 50,
    },
    owner: {
      type: 'string',
      required: true,
      maxLength: 150,
    },
    neutered: {
      type: 'boolean',
      required: true,
    },
    how_long: {
      type: 'number',
      required: true,
      maxLength: 2,
    },
    is_first: {
      type: 'boolean',
      required: true,
    },
    id_other_pets: {
      model: 'Other_pet',
      required: true,
    },
    dog_age: {
      type: 'number',
      required: true,
      maxLength: 2,
    },
    breed: {
      type: 'string',
      required: true,
      maxLength: 50,
    },
    where_got: {
      type: 'string',
      required: true,
      maxLength: 150,
    },
    payed: {
      type: 'boolean',
      required: true,
    },
    age_got: {
      type: 'number',
      required: true,
      maxLength: 3,
    },
    dog_personality: {
      type: 'string',
      required: true,
      maxLength: 300,
    },
    id_why_dog: {
      model: 'Why_dog',
      required: true,
    },
    good_caracteristics: {
      type: 'string',
      required: true,
      maxLength: 300,
    },
    involved_people: {
      type: 'string',
      required: true,
      maxLength: 300,
    },
    have_dog_cant_keep: {
      type: 'boolean',
      required: true,
    },
    cant_keep_description: {
      type: 'string',
      required: true,
      maxLength: 300,
    },
    veterinary_last_years: {
      type: 'number',
      required: true,
      maxLength: 4,
    },
    about: {
      type: 'string',
      required: true,
      maxLength: 255,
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

