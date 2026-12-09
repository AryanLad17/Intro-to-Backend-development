import {User} from "../models/users.models.js";

const registerUser = async ( req, res) => {
    try {
        const {username,password,email} = req.body;
        
        if(!username || !email || !password)
            return res.status(400).json({message: "All fields are required"});
        const existingUser = await User.findOne({email: email});
        if(existingUser)
            return res.status(400).json({message: "User already exists"});
        const user = await User.create({
            username,
            email,
            password,
            loggedIn: false
        });
        return res.status(201).json({
            message: "User created successfully",
            user: { 
                _id: user._id,
                username:user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"});
    }
};
const loginUser = async (req,res) => {
    try {
        //check if user exixts;
        const {email,password} = req.body;
        const user = await User.findOne({email:email});
        if(!user)
            return res.status(400).json({message:"user not found"});
        const isPasswordVaild= await user.comparePassword(password);
        if(!isPasswordVaild)
            return res.status(400).json({message:"Invalid password"});
        return res.status(200).json({
            message:"Login Successful",
            user:{
                _id:user._id,
                username:user.username,
                email:user.email,
            }
        });
    } catch (error) {
        return res.status(500).json({message: "Internal server error"});
    }
};
const logoutUser = async ( req , res ) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({email:email});
        if(!user) return res.status(400).json({message:"User not found"});
        user.loggedIn = false;
        res.status(200).json({message:"Logout successful"});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message:"INternal server error"});
    }
}
export {registerUser,loginUser,logoutUser};