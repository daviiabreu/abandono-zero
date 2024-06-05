const assert = require("assert");
const controller = require("../../api/controllers/NeverHadFormsController");
const sinon = require("sinon");

const NEVERHADFORM = {
  id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a",
  id_user: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5d",
  dog_size: "small",
  fur: "xxx",
  color_preference: "red",
  gender: "male",
  age: 5,
  breed: "Spitz",
  id_why_have_dog: "959aa0fa-2bd6-4a54-8586-6efc1f9317fb",
  name: "Zoio",
  why_name: "kcsn osos aoidsojv asoidoa",
  buy_or_adopt: "buy",
  when_include: 12,
  expected_personality: "cute",
  dog_expenses: "Yes",
  dog_expenses_value: 5000
}

const mockAsync = (model, module, result = null) => {
  return sinon.stub(model, module).resolves(result);
};

const RESPONSE = {
  json: function (data) {
    return data;
  },
  serverError: function (error) {
    throw error;
  }
};


describe("NeverHadFormsController", () => {
  it("Deve criar o formulário com sucesso", async () => {

    const databaseStub = mockAsync(NeverHadForm, "create", true);
    const req = {
      body: NEVERHADFORM,
    };

    const result = await controller.create(req, RESPONSE);

    assert.strictEqual(databaseStub.calledOnce, true);
    assert.deepStrictEqual(result, NEVERHADFORM);
  });

  it("Deve retornar todos os formulários criados", async() => {
    const databaseStub = mockAsync(NeverHadForm, "find", true);
    const req = {};
    const result = await controller.list(req, RESPONSE);

    assert.strictEqual(databaseStub.calledOnce, true);
  });

  it("Deve retornar o formulário específico baseado no id", async() => {
    const databaseStub = mockAsync(NeverHadForm, "findOne", NEVERHADFORM);
    const req = {
      params: {
        id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
      }
    };
    const result = await controller.getById(req, RESPONSE);

    assert.strictEqual(databaseStub.calledOnce, true);
    assert.deepStrictEqual(result, NEVERHADFORM);
  });

  it("Deve atualizar um dado específico da tabela", async() => {
    const databaseStub = mockAsync(NeverHadForm, "updateOne", true);
    const req = {
      params: {
        id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
      },
      body: {
        fur: "mmm"
      }
    };
    const result = await controller.update(req, RESPONSE);

    assert.strictEqual(databaseStub.calledOnce, true);
    assert.deepStrictEqual(result, true);
  });

  it("Deve deletar uma linha da tabela no banco de dados", async() => {
    const databaseStub = mockAsync(NeverHadForm, "destroyOne", true);
    const req = {
      params: {
        id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
      }
    }
    const result = await controller.delete(req, RESPONSE);

    assert.strictEqual(databaseStub.calledOnce, true);
    assert.deepStrictEqual(result, {message: "Why_dog entry deleted successfully"});
  })


});

