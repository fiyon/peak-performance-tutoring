const mongoose = require("mongoose");
const studentsSchema = new mongoose.Schema({
    studentId:{
        type:String,
        required:true,
        unique:true
    },
    name: {type:String, required:true},
    school:{type:String, required:true},
    class:{type:String, required:true},
    subjects:{type:[String], required:true},
    type:{type:String, required:true},
    phone:{type:String, required:true},
    
    
})

const studentsModel = mongoose.model("students", studentsSchema);
module.exports = studentsModel;



