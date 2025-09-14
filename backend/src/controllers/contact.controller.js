import ContactMessage from "../models/ContactMessage.js"; // Import the blueprint we just created

// @description: Create a new contact message
// @route:       POST /api/contact
// @access:      Public

// This is an 'async' function because interacting with a database is an asynchronous operation.
export const createContactMessage = async (req, res) => {
  // We use a try...catch block to handle any potential errors.
  try {
    // We extract the name, email, and message from the 'body' of the incoming request from the frontend.
    const { name, email, message } = req.body;

    // --- Simple Validation ---
    // If any of the required fields are missing, send back a 400 (Bad Request) error.
    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ message: "Please fill out all required fields." });
    }

    // --- Create a New Document ---
    // We use our 'ContactMessage' model to create a new document in the database.
    // The create() method takes an object with the data we want to save.
    const newMessage = await ContactMessage.create({
      name,
      email,
      message,
    });

    // --- Send a Success Response ---
    // If the document was created successfully, send back a 201 (Created) status.
    // We also send a success message and the data of the new message that was saved.
    res.status(201).json({
      success: true,
      message: "Thank you! Your message has been received.",
      data: newMessage,
    });
  } catch (error) {
    // --- Error Handling ---
    // If anything goes wrong in the 'try' block, we catch the error here.
    console.error(`Error in createContactMessage: ${error.message}`);
    // We send back a 500 (Internal Server Error) status and a generic error message.
    res
      .status(500)
      .json({
        success: false,
        message: "Server error: Could not save your message.",
      });
  }
};
