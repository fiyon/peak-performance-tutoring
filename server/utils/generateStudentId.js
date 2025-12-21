const studentsModel = require("../models/students");

const generateStudentId = async() => {
    const date = new Date();
    const count = await studentsModel.countDocuments();
    const newId = `STD-${date.getFullYear()}-${count + 1}`;
    return newId;
}
    
module.exports = generateStudentId;

