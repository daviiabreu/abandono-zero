module.exports = {
  tableName: 'userForms',
  attributes: {
    idUsers: {
      model: 'User',
    },
    age: {
      type: 'number',
    },
    sex: {
      type: 'string',
      maxLength: 10
    },
    education: {
      type: 'string',
      maxLength: 100,
    },
    homeType: {
      type: 'string',
      maxLength: 100,
    },
    family: {
      type: 'string',
      maxLength: 100,
    },
    familyIncome: {
      type: 'string',
      maxLength: 100,
    },
    homeMembers: {
      type: 'string',
      maxLength: 30,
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
  },
};