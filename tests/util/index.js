const sinon = require("sinon");

const mockAsync = (model, module, result = null) => {
  return sinon.stub(model, module).resolves(result);
};

const RESPONSE = {
  json: function (data) {
    return data;
  },

  serverError: function (err) {
    throw err;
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
  why: "Tenho alergia a pelos de cachorro.",
};

const USER = {
  id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a",
  phoneNumber: "99999999999",
};

module.exports = {
  mockAsync,
  RESPONSE,
  REASON,
  USERFORM,
  USER
};
