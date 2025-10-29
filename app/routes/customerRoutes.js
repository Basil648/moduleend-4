const express = require("express")
const router = express.Router()
const { createCustomer, getAllCustomers, updateCustomer, deleteCustomer } = require("../controllers/customerController")
const { authUser } = require("../middleware/authMiddleware")
const { authorizeRole } = require("../middleware/roleMiddleware")

router.post("/", authUser, authorizeRole("admin"), createCustomer)
router.get("/", authUser, getAllCustomers)
router.patch("/:id", authUser, authorizeRole("admin"), updateCustomer)
router.delete("/:id", authUser, authorizeRole("admin"), deleteCustomer)



module.exports = router