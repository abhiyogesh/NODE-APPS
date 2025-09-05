const express = require("express");
const { body } = require("express-validator");
const User = require("../models/user");
const isAuth = require('../middleware/is-auth');

const authController = require("../controllers/auth");

const router = express.Router();

router.put("/signup", [
  body("email")
    .isEmail()
    .withMessage("Please enter a valid email address")
    .custom((value, { req }) => {
      return User.findOne({ email: value }).then((userDoc) => {
        if (userDoc) {
          return Promise.reject("Email already exists");
        }
      });
    })
    .normalizeEmail(),
    body("password")
      .trim()
      .isLength({ min: 5 }),
      //.withMessage("Please enter a password with at least 5 characters.")
     // .isAlphanumeric()
     // .withMessage("Password must contain only letters and numbers."),
    body("name").trim().not().isEmpty()
], authController.signup);


router.get('/status', isAuth, authController.getUserStatus);

router.patch(
  '/status',
  isAuth,
  [
    body('status')
      .trim()
      .not()
      .isEmpty()
  ],
  authController.updateUserStatus
);

router.post("/login", authController.login);

module.exports = router;
