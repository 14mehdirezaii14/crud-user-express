const express = require("express")

const router = express.Router()

const logger = require("../middleware/logger");
const auth = require("../middleware/auth");


const userControllers = require("../controller/users")


router.get("/", logger, userControllers.getAllUsers)

router.get("/:id", logger, userControllers.getUsersById)

router.put("/edit/:id", logger, userControllers.updateUser)

router.delete("/delete/:id", logger, userControllers.deleteUser)

router.post("/", auth, userControllers.createUser)

module.exports = router