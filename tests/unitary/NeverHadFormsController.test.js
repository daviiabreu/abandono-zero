const assert = require("assert");
const sinon = require("sinon");
const controller = require("../../api/controllers/NeverHadFormsController");
const { mockAsync, NEVERHADFORM, RESPONSE } = require("../util");
const sails = require('sails');

describe("NeverHadFormsController", () => {

    afterEach(() => {
        sinon.restore();
    });

    describe('create', () => {
        it("Deve criar o formulário com sucesso", async () => {
            // Arrange
            const createStub = mockAsync(NeverHadForm, "create", NEVERHADFORM);
            const getUserIdStub = sinon.stub(sails.helpers, 'getUserId').resolves(NEVERHADFORM.id_user);
            const req = {
                body: NEVERHADFORM,
                headers: { authorization: "eyASCacascSACoIJNdcuiascAP" }
            };

            // Act
            const result = await controller.create(req, RESPONSE);

            // Assert
            assert.strictEqual(createStub.calledOnce, true);
            assert.deepStrictEqual(result, NEVERHADFORM);
            assert.strictEqual(getUserIdStub.calledOnce, true);
        });

        it("Deve retornar erro ao criar o formulário", async () => {
            // Arrange
            const createStub = mockAsync(NeverHadForm, "create").rejects(new Error('Error'));
            const getUserIdStub = sinon.stub(sails.helpers, 'getUserId').resolves(NEVERHADFORM.id_user);
            const req = {
                body: NEVERHADFORM,
                headers: { authorization: "eyASCacascSACoIJNdcuiascAP" }
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.create(req, RESPONSE);
            }, Error);
        });
    });

    describe('list', () => {
        it("Deve retornar todos os formulários criados", async () => {
            // Arrange
            const findStub = mockAsync(NeverHadForm, "find", [NEVERHADFORM]);
            const req = {};

            // Act
            const result = await controller.list(req, RESPONSE);

            // Assert
            assert.strictEqual(findStub.calledOnce, true);
            assert.deepStrictEqual(result, [NEVERHADFORM]);
        });

        it("Deve retornar erro ao buscar todos os formulários", async () => {
            // Arrange
            const findStub = mockAsync(NeverHadForm, "find").rejects(new Error('Error'));
            const req = {};

            // Act & Assert
            await assert.rejects(async () => {
                await controller.list(req, RESPONSE);
            }, Error);
        });
    });

    describe('getById', () => {
        it("Deve retornar o formulário específico baseado no id", async () => {
            // Arrange
            const findOneStub = mockAsync(NeverHadForm, "findOne", NEVERHADFORM);
            const req = {
                params: {
                    id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
                }
            };

            // Act
            const result = await controller.getById(req, RESPONSE);

            // Assert
            assert.strictEqual(findOneStub.calledOnce, true);
            assert.deepStrictEqual(result, NEVERHADFORM);
        });

        it("Deve retornar erro ao buscar formulário por id", async () => {
            // Arrange
            const findOneStub = mockAsync(NeverHadForm, "findOne").rejects(new Error('Error'));
            const req = {
                params: {
                    id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
                }
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.getById(req, RESPONSE);
            }, Error);
        });
    });

    describe('update', () => {
        it("Deve atualizar um dado específico da tabela", async () => {
            // Arrange
            const updateOneStub = mockAsync(NeverHadForm, "updateOne", NEVERHADFORM);
            const req = {
                params: {
                    id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
                },
                body: {
                    fur: "mmm"
                }
            };

            // Act
            const result = await controller.update(req, RESPONSE);

            // Assert
            assert.strictEqual(updateOneStub.calledOnce, true);
            assert.deepStrictEqual(result, NEVERHADFORM);
        });

        it("Deve retornar erro ao atualizar formulário", async () => {
            // Arrange
            const updateOneStub = mockAsync(NeverHadForm, "updateOne").rejects(new Error('Error'));
            const req = {
                params: {
                    id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
                },
                body: {
                    fur: "mmm"
                }
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.update(req, RESPONSE);
            }, Error);
        });
    });

    describe('delete', () => {
        it("Deve deletar uma linha da tabela no banco de dados", async () => {
            // Arrange
            const destroyOneStub = mockAsync(NeverHadForm, "destroyOne", true);
            const req = {
                params: {
                    id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
                }
            }

            // Act
            const result = await controller.delete(req, RESPONSE);

            // Assert
            assert.strictEqual(destroyOneStub.calledOnce, true);
            assert.deepStrictEqual(result, {message: "Why_dog entry deleted successfully"});
        });

        it("Deve retornar erro ao deletar formulário", async () => {
            // Arrange
            const destroyOneStub = mockAsync(NeverHadForm, "destroyOne").rejects(new Error('Error'));
            const req = {
                params: {
                    id: "e0d4b6ab-039c-4dbf-b780-f1de4a32201a"
                }
            }

            // Act & Assert
            await assert.rejects(async () => {
                await controller.delete(req, RESPONSE);
            }, Error);
        });
    });
});
