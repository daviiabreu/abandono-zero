/**
 * Had_dog_form.js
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
    yours: {
      type: 'string',
      required: true,
      maxLength: 50,
    },
    how_long_with: {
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
    age_got: {
      type: 'number',
      required: true,
      maxLength: 3,
    },
    neutered: {
      type: 'boolean',
      required: true,
    },
    months_neutered: {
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
    price: {
      type: 'number',
      required: true,
      maxLength: 10,
    },
    id_why_dog: {
      model: 'Why_dog',
      required: true,
    },
    characteristics_keep: {
      type: 'string',
      required: true,
      maxLength: 150,
    },
    who_chose_name: {
      type: 'string',
      required: true,
      maxLength: 50,
    },
    what_liked_most: {
      type: 'string',
      required: true,
      maxLength: 500,
    },
    didnt_like: {
      type: 'string',
      required: true,
      maxLength: 500,
    },
    vet: {
      type: 'number',
      required: true,
      maxLength: 3,
    },
    vet_reasons: {
      type: 'string',
      required: true,
      maxLength: 500,
    },
    stop_living_with: {
      type: 'number',
      required: true,
      maxLength: 500,
    },
    age_at_time: {
      type: 'number',
      required: true,
      maxLength: 3,
    },
    why_stopped: {
      type: 'string',
      required: true,
      maxLength: 500,
    },
    another_dog: {  
      type: 'boolean',
      required: true,
    },
    why: {
      type: 'string',
      required: true,
      maxLength: 500,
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

