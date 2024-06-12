const assert = require("assert");
const sinon = require("sinon");
const controller = require("../../api/controllers/OtherPetsController");
const { mockAsync, RESPONSE, USER } = require("../util");
const sails = require('sails');

describe("OtherPetsController", () => {

    afterEach(() => {
        sinon.restore();
    });

    describe('create', () => {
        it("Deve criar um outro animal de estimação com sucesso", async () => {
            // Arrange
            const getUserIdStub = sinon.stub(sails.helpers, 'getUserId').resolves(USER.id);
            const createStub = mockAsync(OtherPet, "create", USER);
            const req = {
                body: USER,
                headers: { authorization: "eyASCacascSACoIJNdcuiascAP" }
            };

            // Act
            const result = await controller.create(req, RESPONSE);

            // Assert
            assert.strictEqual(getUserIdStub.calledOnce, true);
            assert.strictEqual(createStub.calledOnce, true);
            assert.deepStrictEqual(result, USER);
        });

        it("Deve retornar erro ao criar outro animal de estimação", async () => {
            // Arrange
            const getUserIdStub = sinon.stub(sails.helpers, 'getUserId').resolves(USER.id);
            const createStub = mockAsync(OtherPet, "create").rejects(new Error('Error'));
            const req = {
                body: USER,
                headers: { authorization: "eyASCacascSACoIJNdcuiascAP" }
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.create(req, RESPONSE);
            }, Error);
        });
    });

    describe('list', () => {
        it("Deve retornar todos os outros animais de estimação", async () => {
            // Arrange
            const findStub = mockAsync(OtherPet, "find", [USER]);
            const req = {};

            // Act
            const result = await controller.list(req, RESPONSE);

            // Assert
            assert.strictEqual(findStub.calledOnce, true);
            assert.deepStrictEqual(result, [USER]);
        });

        it("Deve retornar erro ao buscar todos os outros animais de estimação", async () => {
            // Arrange
            const findStub = mockAsync(OtherPet, "find").rejects(new Error('Error'));
            const req = {};

            // Act & Assert
            await assert.rejects(async () => {
                await controller.list(req, RESPONSE);
            }, Error);
        });
    });

    describe('getById', () => {
        it("Deve retornar um outro animal de estimação por ID", async () => {
            // Arrange
            const findOneStub = mockAsync(OtherPet, "findOne", USER);
            const req = {
                params: { id: "some_id" }
            };

            // Act
            const result = await controller.getById(req, RESPONSE);

            // Assert
            assert.strictEqual(findOneStub.calledOnce, true);
            assert.deepStrictEqual(result, USER);
        });

        it("Deve retornar 'notFound' se o outro animal de estimação não for encontrado", async () => {
            // Arrange
            const findOneStub = mockAsync(OtherPet, "findOne", null);
            const req = {
                params: { id: "some_id" }
            };

            // Act
            const result = await controller.getById(req, RESPONSE);

            // Assert
            assert.strictEqual(findOneStub.calledOnce, true);
            assert.strictEqual(result.statusCode, 404);
        });

        it("Deve retornar erro ao buscar um outro animal de estimação por ID", async () => {
            // Arrange
            const findOneStub = mockAsync(OtherPet, "findOne").rejects(new Error('Error'));
            const req = {
                params: { id: "some_id" }
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.getById(req, RESPONSE);
            }, Error);
        });
    });

    describe('update', () => {
        it("Deve atualizar um outro animal de estimação com sucesso", async () => {
            // Arrange
            const updateOneStub = mockAsync(OtherPet, "updateOne", USER);
            const req = {
                params: { id: "some_id" },
                body: USER
            };

            // Act
            const result = await controller.update(req, RESPONSE);

            // Assert
            assert.strictEqual(updateOneStub.calledOnce, true);
            assert.deepStrictEqual(result, USER);
        });

        it("Deve retornar 'notFound' ao tentar atualizar um outro animal de estimação não encontrado", async () => {
            // Arrange
            const updateOneStub = mockAsync(OtherPet, "updateOne", null);
            const req = {
                params: { id: "some_id" },
                body: USER
            };

            // Act
            const result = await controller.update(req, RESPONSE);

            // Assert
            assert.strictEqual(updateOneStub.calledOnce, true);
            assert.strictEqual(result.statusCode, 404);
        });

        it("Deve retornar erro ao tentar atualizar um outro animal de estimação", async () => {
            // Arrange
            const updateOneStub = mockAsync(OtherPet, "updateOne").rejects(new Error('Error'));
            const req = {
                params: { id: "some_id" },
                body: USER
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.update(req, RESPONSE);
            }, Error);
        });
    });

    describe('delete', () => {
        it("Deve excluir um outro animal de estimação com sucesso", async () => {
            // Arrange
            const destroyOneStub = mockAsync(OtherPet, "destroyOne", {});
            const req = {
                params: { id: "some_id" }
            };

            // Act
            const result = await controller.delete(req, RESPONSE);

            // Assert
            assert.strictEqual(destroyOneStub.calledOnce, true);
            assert.deepStrictEqual(result, { message: "OtherPet entry deleted successfully" });
        });

        it("Deve retornar 'notFound' ao tentar excluir um outro animal de estimação não encontrado", async () => {
            // Arrange
            const destroyOneStub = mockAsync(OtherPet, "destroyOne", null);
            const req = {
                params: { id: "some_id" }
            };

            // Act
            const result = await controller.delete(req, RESPONSE);

            // Assert
            assert.strictEqual(destroyOneStub.calledOnce, true);
            assert.strictEqual(result.statusCode, 404);
        });

        it("Deve retornar erro ao tentar excluir um outro animal de estimação", async () => {
            // Arrange
            const destroyOneStub = mockAsync(OtherPet, "destroyOne").rejects(new Error('Error'));
            const req = {
                params: { id: "some_id" }
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.delete(req, RESPONSE);
            }, Error);
        });
    });
});
