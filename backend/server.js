const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const organizationRoutes =
require("./routes/organizationRoutes");
const featureFlagRoutes =
require("./routes/featureFlagRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/organizations", organizationRoutes);
app.use("/api/features", featureFlagRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Feature Flag API Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});