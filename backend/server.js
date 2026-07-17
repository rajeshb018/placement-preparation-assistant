require("dotenv").config({ path: ".env"});
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

console.log("ENV PATH:", path.join(__dirname, ".env"));
console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("MONGO_URI =",process.env.MONGO_URI);
console.log(process.env.MONGO_URI);
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
