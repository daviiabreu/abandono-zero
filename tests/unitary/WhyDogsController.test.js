const assert = require("assert");
const sinon = require("sinon");
const controller = require("../../api/controllers/WhyDogsController");
const { mockAsync, RESPONSE, USER } = require("../util");
const sails = require('sails');

describe("WhyDogController", () => {

    afterEach(() => {
        sinon.restore();
    });

    describe('create', () => {
        it("Deve criar uma razão para ter um cachorro com sucesso", async () => {
            // Arrange
            const getUserIdStub = sinon.stub(sails.helpers, 'getUserId').resolves(USER.id);
            const createStub = mockAsync(WhyDog, "create", USER);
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

        it("Deve retornar erro ao criar uma razão para ter um cachorro", async () => {
            // Arrange
            const getUserIdStub = sinon.stub(sails.helpers, 'getUserId').resolves(USER.id);
            const createStub = mockAsync(WhyDog, "create").rejects(new Error('Error'));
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
        it("Deve retornar todas as razões para ter um cachorro", async () => {
            // Arrange
            const findStub = mockAsync(WhyDog, "find", [USER]);
            const req = {};

            // Act
            const result = await controller.list(req, RESPONSE);

            // Assert
            assert.strictEqual(findStub.calledOnce, true);
            assert.deepStrictEqual(result, [USER]);
        });

        it("Deve retornar erro ao buscar todas as razões para ter um cachorro", async () => {
            // Arrange
            const findStub = mockAsync(WhyDog, "find").rejects(new Error('Error'));
            const req = {};

            // Act & Assert
            await assert.rejects(async () => {
                await controller.list(req, RESPONSE);
            }, Error);
        });
    });

    describe('getById', () => {
        it("Deve retornar a razão específica para ter um cachorro com sucesso", async () => {
            // Arrange
            const findOneStub = mockAsync(WhyDog, "findOne", USER);
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                }
            };

            // Act
            const result = await controller.getById(req, RESPONSE);

            // Assert
            assert.strictEqual(findOneStub.calledOnce, true);
            assert.deepStrictEqual(result, USER);
        });

        it("Deve retornar erro ao buscar uma razão para ter um cachorro por id", async () => {
            // Arrange
            const findOneStub = mockAsync(WhyDog, "findOne").rejects(new Error('Error'));
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                }
            };

            // Act & Assert
            await assert.rejects(async () => {
                await controller.getById(req, RESPONSE);
            }, Error);
        });

        it("Deve retornar 'Razão para ter um cachorro não encontrada.' ao buscar uma razão inexistente por id", async () => {
            // Arrange
            const findOneStub = mockAsync(WhyDog, "findOne", null);
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                }
            };

            // Act
            const result = await controller.getById(req, RESPONSE);

            // Assert
            assert.strictEqual(findOneStub.calledOnce, true);
            assert.deepStrictEqual(result, { error: 'Razão para ter um cachorro não encontrada.' });
        });
    });

    describe('update', () => {
        it("Deve atualizar a razão para ter um cachorro com sucesso", async () => {
            // Arrange
            const updateOneStub = mockAsync(WhyDog, "updateOne", USER);
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                },
                body: USER
            };
    
            // Act
            const result = await controller.update(req, RESPONSE);
    
            // Assert
            assert.strictEqual(updateOneStub.calledOnce, true);
            assert.deepStrictEqual(result, USER);
        });
    
        it("Deve retornar erro ao atualizar uma razão para ter um cachorro", async () => {
            // Arrange
            const updateOneStub = mockAsync(WhyDog, "updateOne").rejects(new Error('Error'));
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                },
                body: USER
            };
    
            // Act & Assert
            await assert.rejects(async () => {
                await controller.update(req, RESPONSE);
            }, Error);
        });
    
        it("Deve retornar 'Razão para ter um cachorro não encontrada.' ao atualizar uma razão inexistente", async () => {
            // Arrange
            const updateOneStub = mockAsync(WhyDog, "updateOne", null);
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                },
                body: USER
            };
    
            // Act
            const result = await controller.update(req, RESPONSE);
    
            // Assert
            assert.strictEqual(updateOneStub.calledOnce, true);
            assert.deepStrictEqual(result, { error: 'Razão para ter um cachorro não encontrada.' });
        });
    });
    
    describe('delete', () => {
        it("Deve deletar uma razão para ter um cachorro com sucesso", async () => {
            // Arrange
            const destroyOneStub = mockAsync(WhyDog, "destroyOne", true);
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                }
            };
    
            // Act
            const result = await controller.delete(req, RESPONSE);
    
            // Assert
            assert.strictEqual(destroyOneStub.calledOnce, true);
            assert.deepStrictEqual(result, { message: "Why_dog entry deleted successfully" });
        });
    
        it("Deve retornar erro ao deletar uma razão para ter um cachorro", async () => {
            // Arrange
            const destroyOneStub = mockAsync(WhyDog, "destroyOne").rejects(new Error('Error'));
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                }
            };
    
            // Act & Assert
            await assert.rejects(async () => {
                await controller.delete(req, RESPONSE);
            }, Error);
        });
    
        it("Deve retornar 'Razão para ter um cachorro não encontrada.' ao deletar uma razão inexistente", async () => {
            // Arrange
            const destroyOneStub = mockAsync(WhyDog, "destroyOne", null);
            const req = {
                params: {
                    id: "cce825bf-09d5-4c8e-a9be-9f4f4a9dba5a"
                }
            };
    
            // Act
            const result = await controller.delete(req, RESPONSE);
    
            // Assert
            assert.strictEqual(destroyOneStub.calledOnce, true);
            assert.deepStrictEqual(result, { error: 'Razão para ter um cachorro não encontrada.' });
        });
    });
    
    });
    