module.exports = {
  attributes: {
    id_user: {
      model: 'User',
      required: true,
    },
    dog_size: {
      type: 'string',
      required: true,
      maxlength: 10,
    },
    fur: {
      type: 'string',
      required: true,
      maxlength: 10,
    },
    color_preference: {
      type: 'string',
      required: true,
      maxlength: 20,
    },
    gender: {
      type: 'string',
      required: true,
      maxlength: 10,
    },
    age: {
      type: 'number',
      required: true,
    },
    breed: {
      type: 'string',
      required: true,
      maxlength: 100,
    },
    id_why_have_dog: {
      model: 'Why_have_dog',
      required: true,
    },
    name: {
      type: 'string',
      required: true,
      maxlength: 50,
    },
    why_name: {
      type: 'string',
      required: true,
      maxlength: 50,
    },
    buy: {
      type: 'boolean',
      required: true,
    },
    adopt: {
      type: 'boolean',
      required: true,
    },
    when_include: {
      type: 'number',
      required: true,
    },
    expected_personality: {
      type: 'string',
      required: true,
      maxlength: 100, 
    },
    dog_expenses: {
      type: 'boolean',
      required: true,
    },
    dog_expenses_value: {
      type: 'number',
      required: true,
    },
  },
};
