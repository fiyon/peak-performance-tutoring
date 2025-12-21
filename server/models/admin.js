const mongoose = require("mongoose");
const adminSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role:{
        type:String,
        enum:["superadmin","admin"],
        default:"superAdmin"
    }
});

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;