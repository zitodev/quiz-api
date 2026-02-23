const Question =  require('../models/questionModel');
const User = require('../models/userModel')

//add questions
const addQuestion = async (req, res)=>{
    try {
        const {question, options, answer} = req.body;
        const existingQuestion = await Question.findOne({question});
        if(existingQuestion){
            return res.status(402).json({
                message: "Question already added!"
            });
        }
        const newQuestion =  new Question({
            question,
            options,
            answer
        });
        await newQuestion.save();

        res.status(200).json({
            success: true,
            message: "Question added successfully"
        });
    } catch (err) {
        res.status(500).json({message:err.message})

    }
    
};

//get all question (without the answer)
const question = async (req, res)=>{
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page -1) * limit;

        const questions = await Question.find().select("-answer")
        .skip(skip)
        .limit(limit);

        const totalQuestions = await Question.countDocuments();
    
        res.status(201).json({
            currentPage: page,
            totalPages: Math.ceil(totalQuestions / limit),
            totalQuestions,
            questions
        });
    } catch (err) {
        res.status(500).json({message:err.message})

        
    }
    
};

//submit answer
const correctAnswer = async (req, res)=>{
    try {
         const {answer} = req.body;
        const question = await Question.findById(req.params.id);
        if(!question){
            return res.status(404).json({
            message: "question not found!"
            });
        }
        let iscorrect = answer === question.answer;
        if(iscorrect){
            await User.findByIdAndUpdate(req.userInfo.id, {
                $inc: { score: 1}
            }, {new: true})        
        }
        res.json({
            correct: iscorrect
        })
    
    } catch (err) {
        res.status(500).json({message:err.message})
        
    }
}
   

//user score board
const scoreBoard = async (req, res)=>{
    try {
        const  scores =  await User.findById(req.userInfo.id).select("name score")
        res.json(scores)
    } catch (err) {
        res.status(500).json({message: err.message})
        
    }
}


//users general score board
const generalScoreBoard  = async(req, res)=>{
    try {
        const results = await User.find().select("name score -_id");
        res.json(results)
    } catch (err) {
        res.status(500).json({message: err.message})
        
    }
}


module.exports = {addQuestion, question, correctAnswer, scoreBoard, generalScoreBoard}