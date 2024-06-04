module.exports = {
  tableName: "tasks",
  attributes: {
    id: {
      type: 'string',
      columnName: 'id',
      required: true,
      unique: true
    },
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
      required: true,
    },
    dueDate: {
      type: "string",
      required: true,
    },
    status: {
      type: "string",
      required: true,
    },
    createdDate: {
      type: "string",
      required: true,
    },
    type: {
      type: "string",
      defaultsTo: "others",
    },
  },

  beforeCreate: async (values, proceed) => {
    values.id = uuuidv4();
    return proceed();
  }
  
};

