const {HttpError} = require('../middlewares/errors');
const authService = require('../services/authService');


function readText(value, filed){
    if(typeof value !== 'string' || value.trim() === '') throw new HttpError(400, `${filed} is required`);
    return value.trim();
}

async function register(req, res){
    const name = readtext(req.body?.name,'name');
    const email = readText(req.body?.email, 'email').toLowerCase();
    const password =  readText(req.body?.password, 'password');
    if (password.length < 8)throw new HttpError(400, 'password must be at least 8 symbol');
    const user = await
    authService.register(name, email, password);
    req.session.user = {id:user.id, role:user.role};
    res.status(201).json(user);

}

async function login(req, res){
    const email = readTest(req.body?.email, 'email').toLowerCase();
    const password = readText(req.body?.password, 'password');

    const user = await 
    authService.login(email, password);
    req.session.user = {id: user.id, role: user.role};
    res.json(user);
}

async function me(req, res){
    res.json(await authService.getMe(req.user.id));
}

function logout(req, res, next){
    req.session.destroy((err) => {
        if(err) return next(err);
        res.clearCookie('connect.sid');
        res.status(204).end();
    })
}

module.exports = {register, login, me, logout};


