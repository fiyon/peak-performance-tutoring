const express = require("express");
const session = require("express-session");
const cors = require("cors");
const adminauthRoutes = require("./routes/adminauthRoutes");
const registerStudentsRoutes = require("./routes/registerStudentsRoutes");
const connectDB = require("./utils/db");
const studentsRoutes = require("./routes/studentsRoutes");
connectDB();
const app = express();
app.use(cors({
  origin: 'http://localhost:5173', // your frontend URL
  credentials: true                // allow cookies to be sent
}));

app.use(session({
  secret: 'yourSecretKey',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    httpOnly: true,                  // cannot be accessed by JS
    secure: false,                    // must be false on localhost
    sameSite: 'lax'                  // allows cross-port requests
  }
}));

app.use(express.json());
app.use("/api", adminauthRoutes);
app.use("/api", registerStudentsRoutes);
app.use("/api", studentsRoutes);
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
