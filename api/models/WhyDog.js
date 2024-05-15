/**
 * Why_dog.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {

  attributes: {
    child_company: {
      type: 'boolean',
      required: true,
    },
    adult_company: {
      type: 'boolean',
      required: true,
    },
    appearance: {
      type: 'boolean',
      required: true,
    },
    dog_company: {
      type: 'boolean',
      required: true,
    },
    teach_responsibility: {
      type: 'boolean',
      required: true,
    },
    friends: {
      type: 'boolean',
      required: true,
    },
    protection: {
      type: 'boolean',
      required: true,
    },
    help_old_owner: {
      type: 'boolean',
      required: true,
    },
    save_life: {
      type: 'boolean',
      required: true,
    },
    cuteness: {
      type: 'boolean',
      required: true,
    },
    he_chose_me: {
      type: 'boolean',
      required: true,
    },
    gift: {
      type: 'boolean',
      required: true,
    },
    other: {
      type: 'string',
      required: true,
      maxLength: 200,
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

