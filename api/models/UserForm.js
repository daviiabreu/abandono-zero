module.exports = {

  tableName: 'user_forms',
  attributes: {
    id_users: {
      model: 'User',
      //tableName: 'users',
    },
    age: {
      type: 'number',
    },
    male: {
      type: 'boolean',
    },
    female: {
      type: 'boolean',
    },
    education: {
      type: 'string',
      maxLength: 100,
    },
    home_type: {
      type: 'string',
      maxLength: 100,
    },
    family: {
      type: 'string',
      maxLength: 100,
    },
    family_income: {
      type: 'string',
      maxLength: 30,
    },
    home_members: {
      type: 'number',
    },
    full_name: {
      type: 'string',
      maxLength: 255,
    },
    social_name: {
      type: 'string',
      maxLength: 100,
    },
    phone_number: {
      type: 'string',
      maxLength: 40,
    },
    country: {
      type: 'string',
      maxLength: 30,
    },
    state: {
      type: 'string',
      maxLength: 255,
    },
    city: {
      type: 'string',
      maxLength: 255,
    },
    neighborhood: {
      type: 'string',
      maxLength: 255,
    },
    choice: {
      type: 'string',
      maxLength: 50,
    },

  },

};
