const { HttpError } = require('../middlewares/errors');
const reviewService = require('../services/reviewService');

function readReviewBody(body) {
  const { rating, comment } = body ?? {};
  const data = {};
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new HttpError(400, 'rating must be a whole number from 1 to 5');
  }
  data.rating = rating;
  if (comment !== undefined) {
    if (typeof comment !== 'string') throw new HttpError(400, 'comment must be text');
    if (comment.length > 1000) throw new HttpError(400, 'comment is too long (max 1000 characters)');
    data.comment = comment;
  }
  return data;
}

async function list(req, res){
    res.json(await reviewService.listReviews(req.params.id));
}

async function create(req, res) {
    const data = readReviewBody(req.body);
    const review = await
    reviewService.createReview(req.params.id, req.user, data);
    res.status(201).json(review);
}

async function remove(req, res) {
  await reviewService.deleteReview(req.params.id, req.user);
  res.status(204).end();
}

module.exports = { list, create, remove };