
const express = require('express');
const wordRoutes = express.Router();
const mongoose = require('mongoose');


const Word = mongoose.model('Word');


wordRoutes.route('/add').post((req, res) => {
    let word = new Word(req.body);
    word.save()
        .then(() => res.status(200).json({'message': 'Word added successfully'}))
        .catch(() => res.status(400).send("Unable to save to database"));
});


wordRoutes.route('/').get((req, res) => {
    Word.find()
        .then(words => res.status(200).json(words))
        .catch(err => res.status(500).json({ error: 'Database read error' }));
});


wordRoutes.route('/:id').get((req, res) => {
    Word.findById(req.params.id)
        .then(word => {
            if (!word) return res.status(404).send('Data not found');
            res.status(200).json(word);
        })
        .catch(err => res.status(500).send('Database error'));
});


wordRoutes.route('/update/:id').post((req, res) => {
    Word.findById(req.params.id)
        .then(word => {
            if (!word) return res.status(404).send("Data not found");
            word.Term = req.body.Term;
            word.Meaning = req.body.Meaning;
            word.PartOfSpeech = req.body.PartOfSpeech;
            return word.save();
        })
        .then(() => res.status(200).json('Update complete'))
        .catch(err => res.status(500).send("Database update failed"));
});

wordRoutes.route('/delete/:id').get((req, res) => {
    Word.findByIdAndDelete(req.params.id)
        .then(() => res.status(200).json('Successfully removed'))
        .catch(err => res.status(500).json({ error: 'Database delete failed' }));
});



module.exports = wordRoutes;