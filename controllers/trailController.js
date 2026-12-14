const mongoose = require ('mongoose');
const trailService = require('../services/trailService');

async function list(req, res){
    const trails = await 
    trailService.listTrails();
    res.json(trails);
}
async function getOne(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  const trail = await trailService.getTrail(req.params.id);
  if (!trail) return res.status(404).json({ error: 'Trail not found' });
  res.json(trail);
}



//post
async function create(req, res){
    const trail = await
    trailService.createTrail(req.body);
    res.status(201).json(trail);
}

//patch
async function update(req, res){
    if (!mongoose.isValidObjectId(req.params.id)){
        return res.status(400).json({error: 'Invalid id'});

    }

    const trail = await
    trailService.updateTrail(req.parms.id, req.body);
    if(!trail)return res.status(404).json({error: 'Trail not found' });
    res.json(trail);
}

//delete
async function remove(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  const trail = await trailService.deleteTrail(req.params.id);
  if (!trail) return res.status(404).json({ error: 'Trail not found' });
  res.status(204).end();
}

module.exports = { list, getOne, create, update, remove };