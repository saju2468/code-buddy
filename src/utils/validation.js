validator = require("validator");

const validateSignUpData = (req) => {
  const { firstName, lastName, emailId, password } = req.body;

  if (!firstName || !lastName) {
    throw new Error("Name is not valid !!");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Email id Not valid !!");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("Password is not Valid !!");
  }
};

const validateProfileEditData = (req) => {
  const allowedEditFields = ["age", "gender", "skills"];

  const isEditAllowed = Object.keys(res.body).every((field) =>
    allowedEditFields.includes(field),
  );

  return isEditAllowed;
};

module.exports = { validateSignUpData };
