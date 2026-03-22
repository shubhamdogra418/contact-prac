const express = require("express");
const router = express.Router();

const {
  getContacts,
  getContact,
  createContact,
  deleteContact,
  updateContact,
} = require("../controllers/contactConroller");

const {
  contactValidationRules,
  validate,
} = require("../middlewares/validateContact");

const protect = require("../middlewares/authMiddleware");

router
  .route("/")
  .get(protect, getContacts)
  .post(protect, contactValidationRules, validate, createContact);
router
  .route("/:id")
  .post(protect, getContact)
  .delete(protect, deleteContact)
  .put(protect, contactValidationRules, validate, updateContact);

module.exports = router;
