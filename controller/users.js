const { json } = require("express")
const users = require("../data/users")

const getAllUsers = (req, res) => {
    res.json(users)
}

const getUsersById = (req, res) => {
    const userId = Number(req.params.id)

    const user = users.find(user => user.id === userId)
    if (!user) {
        return res.status(404).json({
            message: "user not found"
        })
    }
    return res.json(user)
}

const createUser = (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age,
    }

    users.push(newUser);

    return res.status(201).json({
        message: "created user",
        user: newUser
    })
}

const deleteUser = (req, res) => {
    const { id } = req.params;

    const userIndex = users.findIndex(
        (user) => user.id === Number(id)
    );

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found",
        });
    }

    const deletedUser = users.splice(userIndex, 1);

    return res.status(200).json({
        message: "User deleted successfully",
        user: deletedUser[0],
    });
};

const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, age } = req.body;

        const user = users.find((user) => user.id === Number(id));


        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        user.name = name ?? user.name;
        user.age = age ?? user.age;
        user.id = id


        res.status(200).json({
            message: "User updated successfully",
            user,
        });
    } catch (error) {
        next(error);
    }
};



module.exports = {
    getAllUsers,
    getUsersById,
    createUser,
    updateUser,
    deleteUser
}