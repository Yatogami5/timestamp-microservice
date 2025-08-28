// index.js
// where your node app starts

// init project
var express = require('express');
var cors = require('cors');
var path = require('path');

var app = express();

// enable CORS so that your API is remotely testable by FCC
app.use(cors({ optionsSuccessStatus: 200 }));  

// serve static files from /public
app.use(express.static('public'));

// serve the homepage
app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, 'views/index.html'));
});

// helper function to check for invalid dates
const isInvalidDate = (date) => date.toString() === "Invalid Date";

// endpoint for empty date → returns current timestamp
app.get("/api", function (req, res) {
  const now = new Date();
  res.json({
    unix: now.getTime(),
    utc: now.toUTCString()
  });
});

// endpoint for a specific date or Unix timestamp
app.get("/api/:date", function (req, res) {
  const dateParam = req.params.date;
  let date;

  // if dateParam is only digits, treat it as Unix timestamp
  if (/^\d+$/.test(dateParam)) {
    date = new Date(parseInt(dateParam));
  } else {
    date = new Date(dateParam);
  }

  // return error if date is invalid
  if (isInvalidDate(date)) {
    return res.json({ error: "Invalid Date" });
  }

  // return JSON with unix and utc
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// keep the original FCC test endpoint
app.get("/api/hello", function (req, res) {
  res.json({ greeting: 'hello API' });
});

// listen on environment port or 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
