module.exports = {

  attributes: {
    id: {
      type: 'string',
      columnName: 'id',
      required: true,
      unique: true
    },
    id_user: {
      model: 'OtherPet',
      //required: true
    },
    cats: {
      type: 'number',
    },
    dogs: {
      type: 'number',
    },
    other: {
      type: 'number',
    },

  },

  beforeCreate: async (values, proceed) => {
    values.id = uuuidv4();
    return proceed();
  }

};

