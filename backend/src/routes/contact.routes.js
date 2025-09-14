import express from "express";
import { createContactMessage } from "../controllers/contact.controller.js"; // Import our worker function

// Create a new router instance from Express
const router = express.Router();

// Define the route
// router.post('/', ...) means this route will only respond to HTTP POST requests.
// When a POST request is made to '/api/contact', the 'createContactMessage' function will be executed.
router.post("/", createContactMessage);

// Export the router so our main server.js file can use it
export default router;
