import express from "express";
import { User } from "../models/userModel.js";

const router = express.Router();

// Route for save a new user
router.post("/", async (request, response) => {
  try {
    if (
      !request.body.name ||
      !request.body.email
    ) {
      return response.status(400).send({
        message: "Send all required fields!",
      });
    }

    const newUser = {
      name: request.body.name,
      email: request.body.email,
      age: request.body.age,
    };

    const user = await User.create(newUser);

    return response.status(201).send(user);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for get all users from db
router.get("/", async (request, response) => {
  try {
    const users = await User.find({});
    return response.status(200).json({
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for get user from db by id
router.get("/:id", async (request, response) => {
  try {
    const { id } = request.params;

    const user = await User.findById(id);
    return response.status(200).json(user);
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for update a user
router.put("/:id", async (request, response) => {
  try {
    if (
      !request.body.name ||
      !request.body.email
    ) {
      return response.status(400).send({
        message: "Send all required fields!",
      });
    }

    const { id } = request.params;

    const result = await User.findByIdAndUpdate(id, request.body);

    if (!result) {
      return response.status(404).json({ message: "User not found!" });
    }
    return response.status(200).json({ message: "User updated successfully!" });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

// Route for delete a user
router.delete("/:id", async (request, response) => {
  try {
    const { id } = request.params;

    const result = await User.findByIdAndDelete(id);

    if (!result) {
      return response.status(404).json({ message: "User not found!" });
    }
    return response.status(200).json({ message: "User deleted successfully!" });
  } catch (error) {
    console.log(error.message);
    response.status(500).send({ message: error.message });
  }
});

export default router;
