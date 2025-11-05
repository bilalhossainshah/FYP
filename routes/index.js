var express = require('express');
var router = express.Router();
var user = require("./user");
var journal = require("./journal");


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Ali Journal' , message: 'Welcome to Journal APP'});
});

router.use('/user', user);
router.use('/journal', journal);

module.exports = router;
