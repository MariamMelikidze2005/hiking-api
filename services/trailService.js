const Trail = require('../models/Trail');
const { HttpError } = require('../middlewares/errors');

function canManage(trail, user) {
  return Boolean(user) && (user.role === 'admin' || trail.author?.equals(user.id));
}

async function findTrailOr404(id) {
  const trail = await Trail.findById(id);
  if (!trail) throw new HttpError(404, 'Trail not found');
  return trail;
}

async function listTrails(query) {
  const filter = { status: 'approved' };
  if (typeof query.region === 'string') filter.region = query.region;
  if (typeof query.difficulty === 'string') filter.difficulty = query.difficulty;
  if (query.maxLength !== undefined) {
    const max = Number(query.maxLength);
    if (Number.isNaN(max)) throw new HttpError(400, 'maxLength must be a number');
    filter.lengthKm = { $lte: max };
  }
  return Trail.find(filter);
}

async function getTrail(id, user) {
  const trail = await findTrailOr404(id);
  if (trail.status !== 'approved' && !canManage(trail, user)) {
    throw new HttpError(404, 'Trail not found');
  }
  return trail;
}

async function createTrail(data, authorId) {
  return Trail.create({ ...data, author: authorId, status: 'pending' });
}

async function updateTrail(id, user, data) {
  const trail = await findTrailOr404(id);
  if (!canManage(trail, user)) throw new HttpError(403, 'Only the author or an admin can edit this trail');
  return trail.set(data).save();
}

async function approveTrail(id, user) {
  if (user.role !== 'admin') throw new HttpError(403, 'Only an admin can approve trails');
  const trail = await findTrailOr404(id);
  if (trail.status === 'approved') throw new HttpError(409, 'Trail is already approved');
  trail.status = 'approved';
  return trail.save();
}

async function deleteTrail(id, user) {
  const trail = await findTrailOr404(id);
  if (!canManage(trail, user)) throw new HttpError(403, 'Only the author or an admin can delete this trail');
  await trail.deleteOne();
}

module.exports = { listTrails, getTrail, createTrail, updateTrail, approveTrail, deleteTrail };