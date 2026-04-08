import User from "../models/User.js";

//creat user
export const createUser = async (req, res) => {
    try {

         console.log("BODY DATA:", req.body);  // 👈 add this
        const { name, email, age } = req.body;

        const user = new User({
            name,
            email,
            age
        });

        await user.save();
        res.status(201).json(user);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


//get all user

export const getUser = async (req, res) => {

    try {
        const users = await User.find();
        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// update user

export const updateUser = async (req, res) => {
    try {

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(user)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
};

//delete user
export const deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);

        res.json({ message: "User delete" });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
};