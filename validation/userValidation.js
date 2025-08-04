const {z} = require("zod");

const userValidation = z.object({
    fullName : z.string().max(30),
    email: z.email().toLowerCase(),
    password: z.string().min(3).max(30),
})

module.exports = {userValidation};
