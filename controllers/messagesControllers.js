const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters.";

const validateInput = [
  body("username")
    .trim()
    .isAlpha()
    .withMessage(`username ${alphaErr}`)
    .isLength({ min: 1, max: 10 })
    .withMessage(`username ${lengthErr}`),
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Message cannot be empty.")
    .isLength({ min: 1, max: 200 })
    .withMessage(`text must be between 1 and 200 characters.`),
];
function formatDate(date) {
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

async function getMessages(req, res) {
  const messages = await db.getAllMessages();
  res.render("index", {
    title: "Mini Messageboard",
    messages: messages,
    formatDate,
  });
}

const addMessage = [
  validateInput,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .render("form", { values: req.body, errors: errors.array() });
    }
    const { username, text } = matchedData(req);
    await db.insertMessage({ username, text });
    res.redirect("/");
  },
];

module.exports = { getMessages, addMessage };
