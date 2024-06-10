const assert = require("assert");
const controller = require("../../api/controllers/NeverHadFormsController");
const { mockAsync, NEVERHADFORM, RESPONSE } = require("../util");



describe("NeverHadFormsController", () => {
  it("Deve criar o formulário com sucesso", async () => {

    const databaseStub = mockAsync(NeverHadForm, "create", true);
    const req = {
      body: NEVERHADFORM,
      headers: { authorization: "eyASCacascSACoIJNdcuiascAP" }
    };

    const result = await controller.create(req, RESPONSE);

    assert.strictEqual(databaseStub.calledOnce, true);
    assert.deepStrictEqual(result, true);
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

