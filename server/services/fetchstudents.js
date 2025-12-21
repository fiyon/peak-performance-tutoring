const studentsModel = require("../models/students");

const fetchstudents = async (req,res) => {
    try {
        const students = await studentsModel.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = fetchstudents;