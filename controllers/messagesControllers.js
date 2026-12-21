const db = require("../db/queries");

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

async function addMessage(req, res) {
  const { username, text } = req.body;
  await db.insertMessage({ username, text });
  res.redirect("/");
}

module.exports = { getMessages, addMessage };
