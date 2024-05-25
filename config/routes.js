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
  '/login': { view: 'pages/login' },
  '/formspastone': {view: 'pages/past_form/past_form_part_one'},
  '/formspasttwo': {view: 'pages/past_form/past_form_part_two'},
  '/formspastthree': {view: 'pages/past_form/past_form_part_three'},
  '/formspastfour': {view: 'pages/past_form/past_form_part_four'},
  '/formspastfive': {view: 'pages/past_form/past_form_part_five'},
  '/formspastsix': {view: 'pages/past_form/past_form_part_six'},
  '/formspastseven': {view: 'pages/past_form/past_form_part_seven'},
  '/formsresenha': { view: 'pages/forms_resenha' },
  '/signup': { view: 'pages/sign_up.ejs' },
  '/nullforms' : { view: 'pages/null_forms' },
  '/forms-future' : { view: 'pages/forms-future' },
  '/forms-presente' : { view: 'pages/formsPresente' },

  //UserFormsController
  'POST /userForms': 'UserFormsController.create',
  'GET /userForms': 'UserFormsController.getAll',
  'GET /userForms/:id': 'UserFormsController.getById',
  'DELETE /userForms/:id': 'UserFormsController.delete',
  'PUT /userForms/:id': 'UserFormsController.update',
  '/signup': { view: 'pages/sign_up' },

  //UsersController
  "POST /users": "UsersController.create",
  "GET /users": "UsersController.list",
  "GET /users/:id": "UsersController.getById",
  "PUT /users/password/:id/:password": "UsersController.updatePassword",
  //"PUT /users/email/:id": "UsersController.updateEmail",

  //ContactsController
  "POST /contact/:id_users": "ContactsController.create",
  "GET /contact": "ContactsController.list",
  "GET /contact/id/:id": "ContactsController.getById",
  "PUT /contact/:id_users": "ContactsController.updatePhone",

  //HasDogFormsController
  'POST /has_dog_form': 'HasDogFormController.create',
  'GET /has_dog_form/getAll': 'HasDogFormsController.getAll',
  'GET /has_dog_form/getById/:id': 'HasDogFormsController.getById',
  'PUT /has_dog_form/update/:id': 'HasDogFormsController.update',

  //HadDogFormsConstroller
  'POST /had_dog_form/create': 'HadDogFormsController.create',
  'GET /had_dog_form/getAll': 'HadDogFormsController.getAll',
  'GET /had_dog_form/getByIf/:id': 'HadDogFormsController.getById',
  'PUT /had_dog_form/update/:id': 'HadDogFormsController.update',

  //DontWantFormsController
  'POST /dontWantForm/create': 'DontWantFormController.create',
  'GET /dontWantForm/getAll': 'DontWantFormController.getAll',
  'PUT /dontWantForm/update/:id': 'DontWantFormController.update',

  //WhyHaveDogController
  'POST /whyHaveDog/create': 'WhyHaveDogController.create',
  'GET /whyHaveDog/getAll': 'WhyHaveDogController.getAll',

  //WhyDogController
  'POST /whyDog': 'WhyDogController.create',
  'GET /whyDog': 'WhyDogController.list',
  'GET /whyDog/:id': 'WhyDogController.getById',
  'PUT /whyDog/:id': 'WhyDogController.update',
  'DELETE /whyDog/:id': 'WhyDogController.delete',

  //OtherPetController
  'POST /otherPet': 'OtherPetsController.create',
  'GET /otherPet': 'OtherPetsController.list',
  'GET /otherPet/:id': 'OtherPetsController.getById',
  'PUT /otherPet/:id': 'OtherPetsController.update',
  'DELETE /otherPet/:id': 'OtherPetsController.delete',

  //NeverHadFormController
  'POST /neverHadForm': 'neverHadFormController.create',
  'GET /neverHadForm': 'neverHadFormController.list',
  'GET /neverHadForm': 'neverHadFormController.getById',
  'PUT /neverHadForm/:id': 'neverHadFormController.update',
  'DELETE /neverHadForm/:id': 'neverHadFormController.delete',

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