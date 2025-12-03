const mongoose = require('mongoose');
const Schema = mongoose.Schema;


let Word = new Schema({
    Term: {
        type: String,
        required: true
    },
    Meaning: {
        type: String
    },
    PartOfSpeech: {
        type: String
    }
}, {
    collection: 'vocabulary'
});


module.exports = mongoose.model('Word', Word);