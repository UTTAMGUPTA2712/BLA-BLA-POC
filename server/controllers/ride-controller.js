const { ride_service } = require("../services");
const { handle_error } = require("../lib/error_handler");

/**
 * Controller function to retrieve a filtered list of rides based on request parameters.
 * Handles successful and error responses.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.get_filtered_rides = async (req, res) => {
  try {
    const response = await ride_service.get_filtered_rides(req);
    res.status(200).send(response);
  } catch (error) {
    console.log("Error during getting rides: ", error);
    handle_error(res, error);
  }
};

/**
 * Controller function to create a new ride based on the request body.
 * Handles successful and error responses.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create_ride = async (req, res) => {
  try {
    const response = await ride_service.create_ride(req);
    if (!response) throw new Error("Ride could not be created.");
    res.status(201).send(response);
  } catch (error) {
    console.log("Error during adding ride: ", error);
    handle_error(res, error);
  }
};

/**
 * Controller function to retrieve a ride by ID.
 * Handles successful and error responses.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.get_ride_by_id = async (req, res) => {
  try {
    const response = await ride_service.get_ride_by_id(req);
    if (!response) throw new Error("Ride not found.");
    res.status(200).send(response);
  } catch (error) {
    console.log("Error during getting ride by ID: ", error);
    handle_error(res, error);
  }
}