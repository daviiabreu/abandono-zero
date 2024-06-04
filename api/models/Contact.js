module.exports = {

  attributes: {
    id: {
      type: 'string',
      columnName: 'id',
      required: true,
      unique: true
    },
    id_users: {
      model: 'User',
      //required: true,
    },
    full_name: {
      type: 'string',
      maxLength: 255,
    },
    social_name: {
      type: 'string',
      maxLength: 150,
    },
    phone: {
      type: 'number',
      unique: true,
    },

  },

  beforeCreate: async (values, proceed) => {
    values.id = uuuidv4();
    return proceed();
  }

};

