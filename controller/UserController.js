const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../model/UserModel");
const jwt_key =process.env.JWT_SECRET || "your_jwt_secret_here";





//Register function

const registerAPI = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const emailCheck = await User.findOne({ email });
        if (emailCheck) {
            return res.status(400).json({ message: "user email already registered" });
        }
        if(!name || !email || !password){
            return res.status(400).json({success:false, message:"All fields are required"});
        }
        if(password.length < 8) {
            return res.status(400).json({success:false, message: "Password must be atleaset 8 characters"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: "Registration successfull" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({message:"server error"})
    }
    // Password hashing using bcryp library;


}

const loginApi = async(req,res)=>{
    const {email,password}= req.body;
    try{
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"User email not found, please register first"});

        }
        // passwrod check
        const passwordMatch = await bcrypt.compare(password, user.password);
        if(!passwordMatch){
            return res.status(400).json({message:"unAuthorized: Password mismatch"});

        }
        const token = jwt.sign(
            {userId: user._id, email: user.email},
            jwt_key,
            {expiresIn:'12h'}

        );
        res.status(200).json({message:"Login successfull" , token})
    }catch(err){
        console.error(err.message);
        res.status(500).json({message:"server error"});
    }
}

//user getcurrentUser 
const getCurrentUser = async(req,res)=>{
    try {
        const user = await User.findById(req.user.userId).select("name email");
        if(!user){
            return res.status(400).json({success: false, message:"User not found"});
        }
         res.json({ success: true, user });
    }catch(err){
        console.error(err.message);
        res.status(500).json({success:false , message:"server error"})
    }

}
//update userId
const updateProfile = async(req,res)=>{
    const {name, email} = req.body;

    try{
        if(!name || !email ){
            return res.status(400).json({success:false, message:"valid name and email required"});

        }
        const exists = await User.findOne({email, _id: { $ne: req.user.userId}});
        if(exists){
            return res.status(409).json({success:false, message:"email already in use by another account"});

        }
        const user = await User.findByIdAndUpdate(
            req.user.userId,
            {name, email},
            {new: true, runValidators:true}
        ).select("name email");
        res.json({success:true, user});

    }catch(err){
        console.error(err.message);
        res.status(500).json({success:false, message:" Server error"});
    }
}

const updatePassword = async(req,res)=>{
    const {currentPassword, newPassword} = req.body;
    try{
        if(!currentPassword || !newPassword || newPassword.length < 8 ){
            return res.status(400).json(({success:false, message:"Password Invalid or too short"}));

        }
        const user = await User.findById(req.user.userId).select("password");
        if(!user){
            return res.status(404).json({success:false, message:"User not found"});

        }
        const passwordMatch = await bcrypt.compare(currentPassword, user.password)
        if(!passwordMatch){
            return res.status(401).json({success:false, message:"currentPassword incorrect"});

        } user.password = await bcrypt.hash(newPassword, 10);
        await user.save();
        res.status(200).json({success:true, message:"Password changed"});

    } catch(err){
        console.error(err.message)
        res.status(500).json({success:false , message:"Server error"});

    }
}

module.exports = {registerAPI , loginApi, getCurrentUser,updateProfile,updatePassword};