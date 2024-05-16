/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {
  '/': { view: 'pages/homepage' },
  '/signup': { view: 'pages/sign_up' },

  "POST /users": "UsersController.create",
  "GET /users": "UsersController.list",
  "GET /users/:id": "UsersController.getById",
  "PUT /users/password/:id/:password": "UsersController.updatePassword",
  "PUT /users/email/:id": "UsersController.updateEmail",

  "POST /contact/:id_users": "ContactsController.create",
  "GET /contact": "ContactsController.list",
  "GET /contact/id/:id": "ContactsController.getById",
  "PUT /contact/:id_users": "ContactsController.updatePhone",

  'POST /has_dog_form/create': 'HasDogFormController.create',
  'GET /has_dog_form/getAll': 'HasDogFormController.getAll',
  'GET /has_dog_form/getById/:id': 'HasDogFormController.getById',
  'PUT /has_dog_form/update/:id': 'HasDogFormController.update',


  "POST /users": "UsersController.create",
  "GET /users": "UsersController.list",
  "GET /users/:id": "UsersController.getById",
  "PUT /users/:password": "UsersController.updatePassword",
  "PUT /users/:email": "UsersController.updateEmail",

  "POST /contact": "UsersController.create",
  "GET /contact": "UsersController.list",
  "GET /contact/:id": "UsersController.getById",
  "PUT /contact/:id": "UsersController.update",


  /***************************************************************************
  *                                                                          *
  * More custom routes here...                                               *
  * (See https://sailsjs.com/config/routes for examples.)                    *
  *                                                                          *
  * If a request to a URL doesn't match any of the routes in this file, it   *
  * is matched against "shadow routes" (e.g. blueprint routes).  If it does  *
  * not match any of those, it is matched against static assets.             *
  *                                                                          *
  ***************************************************************************/


};
