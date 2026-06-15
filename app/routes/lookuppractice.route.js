const express = require('express');
const LookUpPracticeController = require('../controller/lookupController');

const router = express.Router();


router.post("/create/department", LookUpPracticeController.createDepartment);
router.post("/create/user", LookUpPracticeController.createUser);
router.post("/create/project", LookUpPracticeController.createProject);
router.post("/create/task", LookUpPracticeController.createTask);

router.get("/question1", LookUpPracticeController.question1);
router.get("/question2", LookUpPracticeController.question2);
router.get("/question3", LookUpPracticeController.question3);
router.get("/question4", LookUpPracticeController.question4);
router.get("/question5", LookUpPracticeController.question5);
router.get("/question6", LookUpPracticeController.question6);
router.get("/question7", LookUpPracticeController.question7);
router.get("/question8", LookUpPracticeController.question8);
router.get("/question9", LookUpPracticeController.question9);
router.get("/question10", LookUpPracticeController.question10);
router.get("/question11", LookUpPracticeController.question11);
router.get("/question12", LookUpPracticeController.question12);
router.get("/question13", LookUpPracticeController.question13);
router.get("/question14", LookUpPracticeController.question14);
router.get("/question16", LookUpPracticeController.question16);
router.get("/question17", LookUpPracticeController.question17);
router.get("/question18", LookUpPracticeController.question18);
router.get("/question19", LookUpPracticeController.question19);


module.exports = router;