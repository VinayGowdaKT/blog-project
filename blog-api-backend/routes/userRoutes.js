const express = require("express");
const router = express.Router();

const {
    createUser,
    getAllUser,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/userControllers");

//create user
router.post("/",createUser);
//get all user
router.get("/",getAllUser);
//get single user
router.get("/:id",getUserById);
//update  user
router.put("/:id",updateUser);
//delete user
router.delete("/:id",deleteUser);

module.exports = router;