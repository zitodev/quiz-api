const express = require('express');
const router = express.Router();
const auth =  require('../middleware/authMiddleware')
const admin = require('../middleware/adminMiddleware')

const {addQuestion, question, correctAnswer, scoreBoard, generalScoreBoard} = require('../controllers/quizController');

router.post('/add', auth, admin, addQuestion);
router.get('/', auth, question);
router.post('/answer/:id', auth, correctAnswer)
router.get('/result', auth, scoreBoard)
router.get('/resultData', auth, admin, generalScoreBoard)

module.exports = router