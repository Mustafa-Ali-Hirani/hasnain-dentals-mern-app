import mongoose from "mongoose";

// A Mongoose Schema defines the structure of the document, default values, validators, etc.
const contactMessageSchema = new mongoose.Schema(
  {
    // 'name' field
    name: {
      type: String, // The data type must be a string
      required: [true, "Please provide a name"], // This field is mandatory
      trim: true, // Removes any whitespace from the beginning and end
    },
    // 'email' field
    email: {
      type: String,
      required: [true, "Please provide an email"],
      // A regular expression to validate that the email format is correct
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email",
      ],
    },
    // 'message' field
    message: {
      type: String,
      required: [true, "Please provide a message"],
    },
  },
  {
    // Options for the schema
    // timestamps: true will automatically add 'createdAt' and 'updatedAt' fields
    timestamps: true,
  }
);

// A Mongoose Model provides an interface to the database for creating, querying, updating, deleting records, etc.
// We are creating a model named 'ContactMessage' based on the schema we defined.
const ContactMessage = mongoose.model("ContactMessage", contactMessageSchema);

export default ContactMessage;
