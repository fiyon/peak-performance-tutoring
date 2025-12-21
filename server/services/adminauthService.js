const Admin = require("../models/admin");

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        console.log(name,email,password)
        const admin = await Admin.create({ name, email, password });
        req.session.admin = admin;
        req.session.role = "admin";
        res.status(201).json({ admin, message: "Admin registered successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
                console.log(email,password)

        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(401).json({ error: "Invalid email or password" });
        }
        if (admin.password !== password) {
            return res.status(401).json({ error: "Invalid email or password" });
        }
        req.session.admin = admin;
        req.session.role = "admin";
        res.status(200).json({ admin });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { register, login };
