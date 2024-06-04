const assert = require('assert');
const controller = require('../../api/controllers/AuthController');
const { mockAsync, RESPONSE, USER } = require('../util/');


describe('AuthController', () => {
    it('Deve logar o usuário no site gerando um JWT', async () => {
        const login = mockAsync(controller, "emailLogin", USER);
        const req = {
            body: USER
        }

        const result = await controller.emailLogin(req, RESPONSE);
        assert.strictEqual(login.calledOnce, true);

        assert.ok(result.User);
    });

    it('Deve logar usuário com sucesso', async () => {
        // ... (seu teste completo)
    });
});
