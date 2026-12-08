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
        return res.status(500).json({message: "Internal server error"});
    }
}
export {registerUser};