const express = require('express');
const router = express.Router();
const controllers = require('../controllers');
const authMiddleware=require('../middlewares/authmiddleware')
router.post('/add',authMiddleware, controllers.journal.addJournal);
router.delete('/delete',authMiddleware, controllers.journal.removeJournal);
router.get('/all',authMiddleware, controllers.journal.getJournals);
module.exports = router;

