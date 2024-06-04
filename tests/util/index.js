const sinon = require("sinon");

const mockAsync = (model, module, result = null) => {
  return sinon.stub(model, module).resolves(result);
};

const RESPONSE = {
  json: function (data) {
    return data;
  },
};
const USER = {
  id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5d",
  email: "joão.s@gmail.com",
  password: "password123",
  isAdmin: false
};


module.exports = {
  mockAsync,
  RESPONSE,
  USER,
};