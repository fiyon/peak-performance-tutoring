const studentsModel = require("../models/students");
const generateStudentId = require("../utils/generateStudentId");

const registerStudentsService = async (req,res) => {
    const data = req.body
    console.log(data)

 const combinedData = data.map(student => {
    return {
        studentId: student.studentId,
        name: student.name,
        school: student.school,
        class: student.className,
        subjects: student.subjects.split(';'),
        type: student.type,
        phone: student.parentPhone.toString(), // use parentPhone from your data
    };
});
console.log(combinedData)

        try{
            const student = await studentsModel.insertMany(combinedData)
            console.log(student)
            res.status(201).json({message:"Student registered successfully",student})
        }catch(error){
            console.log(error)
            res.status(500).json({message:"Failed to register student",error:error.message})
        };
  
};

module.exports = registerStudentsService;
