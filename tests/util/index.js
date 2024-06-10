const sinon = require("sinon");

const mockAsync = (model, module, result = null) => {
  return sinon.stub(model, module).resolves(result);
};

const RESPONSE = {
  json: function (data) {
    return data;
  },
};
const USERFORM = {
  age: 30,
  gender: 'male',
  education: 'Bachelor',
  homeType: 'Apartment',
  family: 'Nuclear',
  familyIncome: '50000',
  homeMembers: '4',
  country: 'Brazil',
  state: 'SP',
  city: 'São Paulo',
  neighborhood: 'Centro',
  dogRelate: 'Loves dogs'
};

const REASON = {
  id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5d",
  email: "joão.s@gmail.com",
  password: "password123",
  isAdmin: false
};

const USER = {
  id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a",
  phoneNumber: "99999999999",
};

module.exports = {
  mockAsync,
  RESPONSE,
  USER,
  REASON,
  USERFORM,
  USER
};
