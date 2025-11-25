const router = require("express").Router()
const { creatTask, getAllTask, showTask, updateTask, deleteTask } = require("../Controllers/taskController.js")


router.post("/create-task", creatTask)
router.get("/get-all-task", getAllTask)
router.get("/show-task/:taskId", showTask)
router.put("/update-task/:taskId", updateTask)
router.delete("/delete-task/:taskId", deleteTask)

module.exports = router