const registerStudentsService = require("../services/registerStudentsService");
const registerStudentsController = async (req, res) => {
    try {
        const student = await registerStudentsService(req,res);
        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }   
}
    
module.exports = registerStudentsController;