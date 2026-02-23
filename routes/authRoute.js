const  express = require('express');
const {registerUser, loginUser, updateUser, deleteUser} = require('../controllers/authController')
const router = express.Router();
const admin = require('../middleware/adminMiddleware')
const auth = require('../middleware/authMiddleware')
const rateLimit = require('express-rate-limit')


const loginLimiter = rateLimit({
    windowMs: 30 * 60 * 1000, //30 minutes
    max : 5,
    message: 'Too many login attempt. Try again later'
})

router.post("/register", registerUser)
router.post('/login', loginLimiter, loginUser)
router.put("/update/:id", auth, updateUser)
router.delete("/delete/:id", auth, admin, deleteUser)




module.exports = router;
