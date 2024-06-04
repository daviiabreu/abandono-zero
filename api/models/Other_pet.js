module.exports = {

  attributes: {
    id: {
      type: 'string',
      columnName: 'id',
      required: true,
      unique: true
    },
    cats: {
      type: 'number',
      required: true,
    },
    dogs: {
      type: 'number',
      required: true,
    },
    other: {
      type: 'number',
      required: true,
    },

  },

  beforeCreate: async (values, proceed) => {
    values.id = uuuidv4();
    return proceed();
  }

};

