const { booking_service } = require("../services");
const { handle_error } = require("../lib/error_handler");

/**
 * Controller function to retrieve a filtered list of bookings based on request parameters.
 * Handles successful and error responses.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.get_filtered_bookings = async (req, res) => {
  try {
    const response = await booking_service.get_filtered_bookings(req);
    res.status(200).send(response);
  } catch (error) {
    console.log("Error during getting bookings: ", error);
    handle_error(res, error);
  }
};

/**
 * Controller function to create a new booking based on the request body.
 * Handles successful and error responses.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create_booking = async (req, res) => {
  try {
    const response = await booking_service.create_booking(req);
    if (!response) throw new Error("Booking could not be created.");
    res.status(201).send(response);
  } catch (error) {
    console.log("Error during adding booking: ", error);
    handle_error(res, error);
  }
};
