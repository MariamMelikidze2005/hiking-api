const Review = require('../models/Review');
const Trail = require('../models/Trail');
const { HttpError } = require('../middlewares/errors');

async function findApprovedTrail(trailId) {
  const trail = await Trail.findById(trailId);
  if (!trail || trail.status !== 'approved') throw new HttpError(404, 'Trail not found');
  return trail;
}

async function listReviews(trailId) {
  await findApprovedTrail(trailId);
  return Review.find({ trail: trailId })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
}

async function createReview(trailId, user, data) {
  const trail = await findApprovedTrail(trailId);
  if (trail.author?.equals(user.id)) throw new HttpError(403, 'You cannot review your own trail');

  const exists = await Review.exists({ trail: trailId, user: user.id });
  if (exists) throw new HttpError(409, 'You already reviewed this trail');

  return Review.create({ ...data, trail: trailId, user: user.id });
}

async function deleteReview(id, user) {
  const review = await Review.findById(id);
  if (!review) throw new HttpError(404, 'Review not found');
  if (user.role !== 'admin' && !review.user.equals(user.id)) {
    throw new HttpError(403, 'Only the author or an admin can delete this review');
  }
  await review.deleteOne();
}

module.exports = { listReviews, createReview, deleteReview };