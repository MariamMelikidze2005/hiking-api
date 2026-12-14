const mongoose = require('mongoose');
const trailSchema = new mongoose.Schema(
    {
        name: {type: String, require:true, trim:true},
        region: {type: String, require:true, trim:true},
        difficulty: {type: String, enum:['easy', 'medium', 'hard'] , require:true},
        lengthKm: {type: Number, min: 0},
        description: {type: String},
        status: {type: String, enum :['pending', 'approved'], default: 'pending'},
        author : {type: mongoose.Schema.Types.ObjectId, ref:'User' },
    },
    {timestamps: true}
);

module.exports = mongoose.model('Trail', trailSchema);