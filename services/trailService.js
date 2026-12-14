const Trail = require('../models/Trail');

async function listTrails() {
    return Trail.find();
}

async function getTrail(id){
    return Trail.findById(id);
}
async function createTrail(data){
    return Trail.create(data);
}

async function updatetrail(id, data){
    return Trail.findByIdAndUpdate(id, data, {new: true, ranValidators:true});
}

async function deleteTrail(id){
    return Trail.findByIdAndDelete(id);
}

module.exports = {listTrails, getTrail, createTrail, updatetrail, deleteTrail}