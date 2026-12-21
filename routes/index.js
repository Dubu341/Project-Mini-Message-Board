const { Router } = require("express");
const indexRouter = Router();
const messagesController = require("../controllers/messagesControllers");

indexRouter.get("/", messagesController.getMessages);

indexRouter.post("/new", messagesController.addMessage);

module.exports = indexRouter;
