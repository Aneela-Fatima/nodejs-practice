// Mock Database for users
const usersDb = [
    { id: 1, username: "aneela", role: "admin" },
    { id: 2, username: "dell_user", role: "developer" }
];

// Controller Action 1: Get all users
export const getAllUsers = (req, res) => {
    console.log("🧠 User Controller: Fetching all users");
    res.json({ success: true, data: usersDb });
};

// Controller Action 2: Create a new user (Simulation)
export const createUser = (req, res) => {
    console.log("🧠 User Controller: Creating a new user");
    const { username, role } = req.body;

    if (!username || !role) {
        return res.status(400).json({ success: false, error: "Username and role are required." });
    }

    const newUser = {
        id: usersDb.length + 1,
        username,
        role
    };

    usersDb.push(newUser);
    res.status(201).json({ success: true, data: newUser });
};

export const getBrokenFeature = (req, res, next) => {
    console.log("💥 Running a broken feature...");
    try {
        // Simulating a major code crash (calling a function that doesn't exist)
        undefinedFunctionCall(); 
    } catch (error) {
        // Catch the error and pass it down the pipeline using next()!
        next(error); 
    }
};