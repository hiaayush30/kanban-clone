const { User } = require("../models/user");


const getUserById = async (id) => {
    try {
        const user = await User.findById(id);
        
        if(!user) {
            return {user, msg: "User not found"};
        };

        return { user, msg: "User found"};
    } catch (error) {
        return { msg: error.message }
    }
};


module.exports = { getUserById: getUserById };