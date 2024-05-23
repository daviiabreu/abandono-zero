/**
 * HadDogForm.js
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
    personality: {
      type: 'string',
      //required: true,
      maxLength: 2000,
    },
    owner: {
      type: 'string',
      maxLength: 50,
    },
    how_long_with: {
      type: 'number',
    },
    is_first: {
      type: 'boolean',
    },
    id_other_pets: {
      model: 'OtherPet'
    },
    age_got: {
      type: 'number'
    },
    neutered: {
      type: 'boolean'
    },
    months_neutered: {
      type: 'number',
    },
    breed: {
      type: 'string',
      maxLength: 50,
    },
    which_breed: {
      type: 'string',
      //required:true,
      maxLength: 100,
    },
    where_got: {
      type: 'string',
      maxLength: 150
    },
    price: {
      type: 'number'
    },
    id_why_dog: {
      model: 'WhyDog'
    },
    characteristics_keep: {
      type: 'string',
    },
    who_chose_name: {
      type: 'string',
      maxLength: 50
    },
    what_liked_most: {
      type: 'string'
    },
    didnt_like: {
      type: 'string'
    },
    vet: {
      type: 'number'
    },
    vet_reasons: {
      type: 'string'
    },
    stop_living_with: {
      type: 'number'
    },
    age_at_time: {
      type: 'number',
    },
    why_stopped: {
      type: 'string'
    },
    another_dog: {  
      type: 'boolean'
    },
    why: {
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

