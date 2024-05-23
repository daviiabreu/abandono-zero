module.exports = {

  attributes: {
    id_user: {
      model: 'User',
      //required: true,
    },
    name: {
      type: 'string',
      //required: true,
      maxLength: 50,
    },
    personality: {
      type: 'string',
      //required: true,
      maxLength: 2000,
    },
    owner: {
      type: 'string',
      //required: true,
      maxLength: 50,
    },
    how_long_with: {
      type: 'string',
      //required: true,
    },
    is_first: {
      type: 'string',
      //required: true,
    },
    other_pets: {
      type: 'string',
      //required: true,
    },
    cats: {
      type: 'number',
      //required: true,
    },
    dogs: {
      type: 'number',
      //required: true,
    },
    age_got: {
      type: 'string',
      //required: true,
    },
    neutered: {
      type: 'string',
      //required: true,
    },
    months_neutered: {
      type: 'string',
      //required: true,
    },
    breed: {
      type: 'string',
      //required: true,
      maxLength: 50,
    },
    which_breed: {
      type: 'string',
      //required:true,
      maxLength: 100,
    },
    where_got: {
      type: 'string',
      //required: true,
      maxLength: 150,
    },
    price: {
      type: 'string',
      //required: true,
    },
    id_why_dog: {
      model: 'WhyDog',
      //required: true,
    },
    characteristics_keep: {
      type: 'string',
      //required: true,
      maxLength: 150,
    },
    who_chose_name: {
      type: 'string',
      //required: true,
      maxLength: 50,
    },
    what_liked_most: {
      type: 'string',
      //required: true,
      maxLength: 500,
    },
    didnt_like: {
      type: 'string',
      //required: true,
      maxLength: 500,
    },
    vet: {
      type: 'string',
      //required: true,
    },
    vet_times: {
      type: 'number',
      //required: true
    },
    vet_reasons: {
      type: 'string',
      //required: true,
      maxLength: 500,
    },
    stop_living_with: {
      type: 'string',
      //required: true,
    },
    age_at_time: {
      type: 'number',
      //required: true,
    },
    why_stopped: {
      type: 'string',
      //required: true,
      maxLength: 500,
    },
    another_dog: {  
      type: 'string',
      //required: true,
    },
    why: {
      type: 'string',
      //required: true,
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

