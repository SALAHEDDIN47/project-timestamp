// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

app.get("/api", (req, res) => {
  const currentDate = new Date(); // Creates a new Date object with current date/time
  res.json({ // Sends JSON response back to client
    unix: currentDate.getTime(), // Returns timestamp like 1698765432100
    utc: currentDate.toUTCString() // Returns string like "Tue, 31 Oct 2023 12:34:52 GMT"
  });
});

app.get("/api/:date", (req, res) => {
    const date = req.params.date; // Extract the date parameter from the URL path
    console.log(date); // Log the received date parameter for debugging
    let unix, utc; // Declare variables to store unix timestamp and UTC string
    
    
    if((new Date(parseInt(date))).toString() === "Invalid Date"){ // Check if the provided date string is invalid
        res.json({error : "Invalid Date"});// If invalid, return error response and stop execution
    }
    
    if((new Date(parseInt(date))).getTime() === parseInt(date) && date.indexOf('-') === -1 && date.indexOf(' ') === -1) {
       /* Check if the date is already a valid Unix timestamp in milliseconds
       Conditions: 
       1. Parsing and converting back gives same number
       2. No hyphens in string (not a date string like "2023-10-31")
      3. No spaces in string (not a date string like "October 31, 2023") */
        console.log(date, 'IN MS');
        unix = parseInt(date);// Convert string to number for unix timestamp
        utc = (new Date(parseInt(date))).toUTCString();// Convert millisecond timestamp to UTC string
    } else {
        console.log(date, 'NOT IN MS');
        unix = (new Date(date)).getTime();// Parse the date string to get millisecond timestamp
        utc = (new Date(parseInt(unix))).toUTCString();// Convert the millisecond timestamp back to UTC string
    }
    res.json({unix , utc }); // Send the final response with both unix and utc formats
});

// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
