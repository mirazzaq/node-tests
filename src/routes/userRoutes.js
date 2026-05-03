import express from "express";

export const createUserRouter = (userService) => {
  const router = express.Router();

  // POST /users
  router.post("/", async (req, res) => {
    try {
      const user = await userService.createUser(req.body);

      res.status(201).json({
        message: "User created successfully",
        data: user
      });

    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  // GET /users
  router.get("/", async (req, res) => {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json(users);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  return router;
};