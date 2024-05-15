

module.exports = {
  tableName : "users",
  attributes: {
    emailAddress: {
      type: 'string',
      required: true,
      unique: true,
      isEmail: true,
      maxLength: 200,
    },

    password: {
      type: 'string',
      required: true,
      protect: true,
    },

    isAdmin: {
      type: 'boolean',
      defaultsTo: false,
    },

  },


};

