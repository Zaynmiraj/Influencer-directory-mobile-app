import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", ""); // Get the token from the Authorization header

  if (!token) {
    return res
      .status(401)
      .json({ message: "Authorization denied, no token", status: false });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Add user information to the request object
    req.user = decoded;

    next(); // Move to the next middleware or route handler
  } catch (error) {
    res.status(401).json({ message: "Token is not valid", status: false });
  }
};
