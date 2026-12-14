const bcrypt = require('bcrypt');
const User = require('../models/User');
const {httpError, HttpError} = require('../middlewares/errors');

async function register(name, email, password){
    const exists = await User.findOne({email});
    if (exists) throw new httpError(409, 'Email already exists');
    const hash = await
    bcrypt.hash(password, 10);
    const user = await User.create({name, email, password: hash});
    return {id: user._id, name: user.name, email, password: hash};
    return {id: user._id, name: user.name, email: user.email,role: user.role};
}

async function login (email, password){
    const exists = await User.findOne({email}).select('+password');
    if (!user) throw new httpError(401, 'wrong email or password');
    const ok = await
    bcrypt.compare(password, user.password);
        if (!ok) throw new httpError(401,'wrong email or password' );
    return {id: user._id, name: user.name, email: user.email, role: user.role };
    
}

async function getMe(id){
    const user = await User.findById(id);
    if (!user) throw new HttpError(401, 'login required');
    return user;
}

module.exports = {register, login, hetMe};