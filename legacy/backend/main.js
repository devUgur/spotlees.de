const express = require("express");
const app = express();

require("dotenv").config();

const cors = require("cors");
const bodyParser = require("body-parser");

const PORT = process.env.PORT || 4000;

const os = require("os");
const https = require("https");
const http = require("http");
const path = require("path");

app.use(express.static("public"));

const mongoose = require("./db/mongoose.js");

app.use(bodyParser.json());
app.use(
  cors({
    origin: [
      "https://spotlees.de",
      "https://www.spotlees.de",
      "http://localhost:5173",
      "http://localhost:3000",
    ],
  })
);

const morgan = require("./logger/MorganLogger.js");
app.use(morgan);

// Public folder
app.use(express.static(path.join(__dirname, "public")));

const contactRoutes = require("./routes/contactRoutes.js");

app.use("/contact", contactRoutes);

(async () => {
  try {
    let httpServer;

    httpServer = http.createServer(app);

    console.clear();

    // Mongodb connect
    await mongoose.connect();

    httpServer.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT} ...`);
    });
  } catch (e) {
    console.log("error: ", e);
  }
})();
