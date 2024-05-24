/**
 * Task.js
 *
 * @description :: A model definition represents a database table/collection.
 * @docs        :: https://sailsjs.com/docs/concepts/models-and-orm/models
 */

module.exports = {
  tableName: "tasks",
  attributes: {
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
};

