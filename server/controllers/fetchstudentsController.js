const fetchstudentsService = require("../services/fetchstudents");
const fetchstudentsController = async (req,res) => {
    try {
        const students = await fetchstudentsService(req,res);
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }

}

module.exports = fetchstudentsController;

    