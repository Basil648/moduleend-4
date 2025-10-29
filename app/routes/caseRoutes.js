const express = require("express")
const router = express.Router()
const { authUser } = require("../middleware/authMiddleware")
const { authorizeRole } = require("../middleware/roleMiddleware")
const { getAllCases, createCase, updateCase, deleteCase, caseSummary } = require("../controllers/caseController")

router.get("/", authUser, getAllCases)
router.post("/", authUser, authorizeRole("admin", "staff"), createCase)
router.patch("/:id", authUser, authorizeRole("admin", "staff"), updateCase)
router.delete("/:id", authUser, authorizeRole("admin", deleteCase))
router.get("/summary", authUser, authorizeRole("admin"), caseSummary)




module.exports = router