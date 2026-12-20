const Hike = require('../models/Hike');
const Trail = require('../models/Trail');
const { HttpError } = require('../middlewares/errors');
const { sendHikeUpdate, notifyUser } = require('../realtime/socket');

function isUserInList(list, userId) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].toString() === userId.toString()) {
      return true;
    }
  }
  return false;
}

async function listHikes() {
  const now = new Date();

  const hikes = await Hike.find({ date: { $gte: now } })
    .sort({ date: 1 })
    .populate('trail', 'name region difficulty lengthKm')
    .populate('guide', 'name')
    .populate('participants', 'name');

  return hikes;
}

async function getHike(id) {
  const hike = await Hike.findById(id)
    .populate('trail', 'name region difficulty lengthKm')
    .populate('guide', 'name')
    .populate('participants', 'name');

  if (!hike) {
    throw new HttpError(404, 'Hike not found');
  }

  return hike;
}

async function createHike(user, data) {
  if (user.role !== 'guide' && user.role !== 'admin') {
    throw new HttpError(403, 'Only guides can create hikes');
  }

  const trail = await Trail.findById(data.trail);
  if (!trail) {
    throw new HttpError(404, 'Trail not found');
  }
  if (trail.status !== 'approved') {
    throw new HttpError(404, 'Trail not found');
  }

  const hike = await Hike.create({
    trail: data.trail,
    guide: user.id,
    date: data.date,
    maxPeople: data.maxPeople,
    description: data.description,
    participants: [],
  });

  return hike;
}
async function joinHike(id, user) {
  const hike = await Hike.findById(id);
  if (!hike) {
    throw new HttpError(404, 'Hike not found');
  }

  const now = new Date();
  if (hike.date < now) {
    throw new HttpError(409, 'This hike has already taken place');
  }

  if (hike.guide.toString() === user.id.toString()) {
    throw new HttpError(409, 'You are the guide of this hike');
  }

  if (isUserInList(hike.participants, user.id)) {
    throw new HttpError(409, 'You already joined this hike');
  }

  if (hike.participants.length >= hike.maxPeople) {
    throw new HttpError(409, 'This hike is full');
  }

  hike.participants.push(user.id);
  await hike.save();

  const updatedHike = await getHike(id);

  sendHikeUpdate(updatedHike);
  notifyUser(
    hike.guide,
    'A new participant joined your hike (' + updatedHike.participants.length + '/' + updatedHike.maxPeople + ')'
  );

  return updatedHike;
}
async function leaveHike(id, user) {
  const hike = await Hike.findById(id);
  if (!hike) {
    throw new HttpError(404, 'Hike not found');
  }

  if (!isUserInList(hike.participants, user.id)) {
    throw new HttpError(409, 'You are not in this hike');
  }

  hike.participants.pull(user.id);
  await hike.save();

  const updatedHike = await getHike(id);

  sendHikeUpdate(updatedHike);

  return updatedHike;
}
async function deleteHike(id, user) {
  const hike = await Hike.findById(id);
  if (!hike) {
    throw new HttpError(404, 'Hike not found');
  }

  const isAdmin = user.role === 'admin';
  const isGuide = hike.guide.toString() === user.id.toString();

  if (!isAdmin && !isGuide) {
    throw new HttpError(403, 'Only the guide or an admin can delete this hike');
  }

  for (let i = 0; i < hike.participants.length; i++) {
    notifyUser(hike.participants[i], 'A hike you joined was cancelled by the guide');
  }

  await Hike.findByIdAndDelete(id);
}
module.exports = {
  listHikes,
  getHike,
  createHike,
  joinHike,
  leaveHike,
  deleteHike,
};