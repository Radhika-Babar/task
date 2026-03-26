const jwt = require("jsonwebtoken");

async function authUser(req, res, next) {
  const authHeader = req.headers.authorization;

  console.log("AUTH HEADER:", authHeader); // 🔥 debug

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  console.log("TOKEN:", token); 

  if (!token || token === "undefined") {
    return res.status(401).json({ message: "Invalid token format" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SEC);
    console.log("VERIFY SECRET:", process.env.JWT_SEC);

    req.user = decoded;
    next();

  } catch (error) {
    console.log("JWT ERROR:", error.message);
    return res.status(401).json({ message: "Unauthorized" });
  }
}

module.exports = {authUser}