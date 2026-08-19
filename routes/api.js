const express = require('express');
const router = express.Router();

const komikController = require('../controller/komikController');
const userController = require('../controller/userController');
const authMidlleware = require('../middleware/authMiddleware');
const genreController = require('../controller/genreController');

router.post("/register", userController.register);
router.post("/login", userController.login);

// Public
router.get('/komik',komikController.getAllKomik);
router.get('/komik/:id',komikController.getKomikById);

// Public Genre
router.get('/genre', genreController.getAllGenre);
router.get('/genre/:id', genreController.getGenreById);

// Protected
router.post('/komik',authMidlleware, komikController.createKomik);
router.put('/komik/:id',authMidlleware, komikController.updateKomik);
router.delete('/komik/:id',authMidlleware, komikController.deleteKomik);

// Protected Genre
router.post('/genre', authMidlleware, genreController.createGenre);
router.put('/genre/:id', authMidlleware, genreController.updateGenre);
router.delete('/genre/:id', authMidlleware, genreController.deleteGenre);

module.exports = router;