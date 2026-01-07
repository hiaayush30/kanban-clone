const { Router } = require("express");

const { getUserById } = require("../actions/user-action");
const { User } = require("../models/user");


const userRouter = Router();


userRouter.get("/:id", async (req, res) => {
    const { id } = req.params;

    if(!id) {
        return res.status(400).json({
            mag: "Id not present"
        });
    };

    const { user, msg } = await getUserById(id);

    if(!user) {
        res.status(401).json({ msg: "User not found"});
    }

    return res.status(200).json({ user: user, msg: msg});

});



userRouter.post("/adduser", async (req, res) => {

    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if(existingUser) {
        return res.status(409).json({ msg: "User already exists" });
    }

    try {
        const user = await User.create({
            username, 
            email,
            password
        });

        return res.status(200).json({ user, msg: "User created successfully" });    
    } catch (error) {
        return res.status(500).json({ msg: "some error occured"})
    }; 
});

module.exports = userRouter;