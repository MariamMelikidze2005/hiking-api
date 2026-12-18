const mongoose = require('mongoose');
const { HttpError } = require('../middlewares/errors');
const hikeService = require('../services/hikeService');

async function list(req, res) {
  const hikes = await hikeService.listHikes();
  res.json(hikes);
}
async function getOne(req, res) {
  const hike = await hikeService.getHike(req.params.id);
  res.json(hike);
}
async function create(req, res) {
  const body = req.body || {};
  const trail = body.trail;
  const date = body.date;
  const maxPeople = body.maxPeople;
  const description = body.description;

  if (typeof trail !== 'string' || !mongoose.isValidObjectId(trail)) {
    throw new HttpError(400, 'trail must be a valid trail id');
  }
  if (typeof date !== 'string') {
    throw new HttpError(400, 'date is required, e.g. 2027-06-15T08:00');
  }
  
  const hikeDate = new Date(date);
  if (isNaN(hikeDate.getTime())) {
    throw new HttpError(400, 'date is not a valid date');
  }
  if (hikeDate < new Date()) {
    throw new HttpError(400, 'date must be in the future');
  }
 if (!Number.isInteger(maxPeople)) {
    throw new HttpError(400, 'maxPeople must be a whole number');
  }
  if (maxPeople < 1 || maxPeople > 50) {
    throw new HttpError(400, 'maxPeople must be between 1 and 50');
  }
 if (description !== undefined) {
    if (typeof description !== 'string') {
      throw new HttpError(400, 'description must be text');
    }
    if (description.length > 1000) {
      throw new HttpError(400, 'description is too long (max 1000 characters)');
    }
  }
  const data = {
    trail: trail,
    date: hikeDate,
    maxPeople: maxPeople,
    description: description,
  };
  const hike = await hikeService.createHike(req.user, data);
  res.status(201).json(hike);
}
async function join(req, res) {
  const hike = await hikeService.joinHike(req.params.id, req.user);
  res.json(hike);
}
async function leave(req, res) {
  const hike = await hikeService.leaveHike(req.params.id, req.user);
  res.json(hike);
}
async function remove(req, res) {
  await hikeService.deleteHike(req.params.id, req.user);
  res.status(204).end();
}
module.exports = {
  list,
  getOne,
  create,
  join,
  leave,
  remove,
};