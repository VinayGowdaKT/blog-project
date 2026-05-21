const User = require("../models/User");

//create user
exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body)
        res.status(201).json(user);
    }catch(error){
        res.status(400).json({message:error.message})
    }
}

//get all user
exports.getAllUser = async(req,res)=>{
    const users = await User.find(req.body);
    res.json(users);
}

//get user by Id
exports.getUserById = async(req,res)=>{
    const user = await User.findById(req.params.id);
    if(!user){
        res.status(404).json({message:"User not found"});
    }
    res.json(user);
}

//update user
exports.updateUser = async (req,res)=>{
    const user = await User.findByIdAndUpdate(req.params.id,req.body, {new:true});
    res.json(user);
}

//delete user
exports.deleteUser = async( req, res)=>{
    const user = await User.findByIdAndDelete(req.body);
    res.json({message:"Account deleted successfully"});
}

