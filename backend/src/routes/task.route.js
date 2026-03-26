const express = require("express");
const taskController = require("../controllers/task.controller");
const {authUser, authAdmin} = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authUser, taskController.createTask);

router.get("/", authUser, taskController.getTasks);

router.put("/:id", authUser, taskController.updateTask);

router.delete("/:id", authUser, taskController.deleteTask)

module.exports = router