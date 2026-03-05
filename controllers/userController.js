import User from "../models/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

const generateToken = (userId) => {

    const payload = userId;
    return jwt.sign({id: userId}, process.env.JWT_SECRET, {expiresIn: "7d"} );
};

export const registerUser = async (req, res) => {
    try {
        const {name,  email, password} = req.body;

        if (!name || !email || !password || password.length < 8) {
            return res.json({ success: false, message: "fill all the fields"})
        }
        const userExists = await User.findOne ({ email});
        if (userExists) {
            return res.json({ success: false, message: "User already exists"})
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({name, email, password: hashedPassword});
        const token = generateToken(user._id.toString());
        res.json({sucess: true, token})
    } catch (error) {
        console.log(error.message);
        return res.json({sucess: false, message: error.message})
        
    }
}