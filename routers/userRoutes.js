const express = require('express')

const userRouter = express.Router();


userRouter.usersParamMiddleware = (req, res, next, value, name) => {
    console.log(`User data fetched with that value :${value}`);
    next();
}

userRouter.get('/', (req, res) => {
    res.send("All users fetched");
})

userRouter.get('/:id', (req, res) => {
    res.send('User data with: ' + req.params.id);
})

module.exports = userRouter;