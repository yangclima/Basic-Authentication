function decodeCredentials(authHeader) {
  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return { username: "", password: "" };
  }

  const encodedCredentials = authHeader.split(" ")[1];
  const decodedBytes = Buffer.from(encodedCredentials, "base64");
  const decodedString = decodedBytes.toString("utf-8");
  const [username, password] = decodedString.split(":");
  return { username, password };
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  const { username, password } = decodeCredentials(authHeader || "");

  if (username === "admin" && password === "admin") {
    return next();
  }

  res.set("WWW-Authenticate", 'Basic realm="user_pages"');
  res.status(401).send("Authentication required.");
}

module.exports = authMiddleware;
