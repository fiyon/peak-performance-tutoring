const { register, login } = require("../services/adminauthService");


const logoutController = async(req,res)=>{
    try {
        req.session.destroy((err)=>{
            if(err){
                console.log(err);
                res.status(500).json({message:"Logout failed",error:err.message});
            }
            console.log("Session Destroyed,user logged out successfully")
            res.clearCookie("connect.sid")
            res.status(200).json({message:"Logout successful"});
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Logout failed",error:error.message});
        
    }
}
// Register Controller
const registerController = async (req, res) => {
    try {
        const result = await register(req, res); // Call your service
        res.status(201).json(result); // Send success response
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Registration failed", error: error.message });
    }
};

// Login Controller
const loginController = async (req, res) => {
    try {
        const result = await login(req, res); // Assuming login is async
        res.status(200).json(result); // Send success response
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Login failed", error: error.message });
    }
};

module.exports = { logoutController,registerController, loginController };
