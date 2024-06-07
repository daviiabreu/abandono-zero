// test/unit/DontWantFormsController.test.js
const assert = require('assert');
const sinon = require('sinon');
const controller = require('../../api/controllers/DontWantFormsController');
const { mockAsync, RESPONSE, REASON } = require('../util');

describe('DontWantFormsController', () => {
    it('Deve criar a resposta com sucesso', async () => {
        //arrange
        const fetchStub = sinon.stub(global, 'fetch');
        const databaseStub = mockAsync(DontWantForm, "create", true);
        const req = {
            body: REASON,
            headers: {
                authorization:"fff"
            }
        };

        //act   
        const result = await controller.create(req, RESPONSE);

        //assert
        assert.deepStrictEqual(result, true);
        assert.strictEqual(databaseStub.calledOnce, true);
        
    });
});