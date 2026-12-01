import contactModel from "../models/contactModel.js";

// Add Contact Message
const addContact = async (req, res) => {
  try {

    const { name, email, phone, message } = req.body;

    const contact = new contactModel({
      name,
      email,
      phone,
      message,
    });

    await contact.save();

    res.json({
      success: true,
      message: "Message Sent Successfully",
    });

  } catch (error) {
    console.log(error);

    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Messages
const getContacts = async (req, res) => {
  try {

    const contacts = await contactModel.find({});

    res.json({
      success: true,
      contacts,
    });

  } catch (error) {
    console.log(error);

    res.json({
      success: false,
      message: error.message,
    });
  }
};

export { addContact, getContacts };