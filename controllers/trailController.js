const { HttpError } = require('../middlewares/errors');
const trailService = require('../services/trailService');

const DIFFICULTIES = ['easy', 'medium', 'hard'];

function readTrailBody(body, partial) {
  const { name, region, difficulty, lengthKm, description } = body ?? {};
  const data = {};

  if (name !== undefined || !partial) {
    if (typeof name !== 'string' || name.trim() === '') throw new HttpError(400, 'name is required');
    data.name = name.trim();
  }
  if (region !== undefined || !partial) {
    if (typeof region !== 'string' || region.trim() === '') throw new HttpError(400, 'region is required');
    data.region = region.trim();
  }
  if (difficulty !== undefined || !partial) {
    if (!DIFFICULTIES.includes(difficulty)) throw new HttpError(400, 'difficulty must be easy, medium or hard');
    data.difficulty = difficulty;
  }
  if (lengthKm !== undefined) {
    if (typeof lengthKm !== 'number' || lengthKm <= 0) throw new HttpError(400, 'lengthKm must be a positive number');
    data.lengthKm = lengthKm;
  }
  if (description !== undefined) {
    if (typeof description !== 'string') throw new HttpError(400, 'description must be text');
    data.description = description;
  }
  if (partial && Object.keys(data).length === 0) throw new HttpError(400, 'Nothing to update');
  return data;
}

async function list(req, res) {
  res.json(await trailService.listTrails(req.query));
}

async function getOne(req, res) {
  res.json(await trailService.getTrail(req.params.id, req.user));
}

async function create(req, res) {
  const data = readTrailBody(req.body, false);
  const trail = await trailService.createTrail(data, req.user.id);
  res.status(201).json(trail);
}

async function update(req, res) {
  const data = readTrailBody(req.body, true);
  res.json(await trailService.updateTrail(req.params.id, req.user, data));
}

async function approve(req, res) {
  res.json(await trailService.approveTrail(req.params.id, req.user));
}

async function remove(req, res) {
  await trailService.deleteTrail(req.params.id, req.user);
  res.status(204).end();
}

module.exports = { list, getOne, create, update, approve, remove };