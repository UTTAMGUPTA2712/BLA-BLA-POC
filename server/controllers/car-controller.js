const { car_service } = require("../services");
const { handle_error } = require("../lib/error_handler");

/**
 * Controller function to retrieve a filtered list of cars based on request parameters.
 * Handles successful and error responses.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.get_filtered_cars = async (req, res) => {
  try {
    const response = await car_service.get_filtered_cars(req);
    res.status(200).send(response);
  } catch (error) {
    console.log("Error during getting cars: ", error);
    handle_error(res, error);
  }
};

/**
 * Controller function to create a new car based on the request body.
 * Handles successful and error responses.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create_or_update_car = async (req, res) => {
  try {
    const response = await car_service.create_or_update_car(req);
    if (!response) throw new Error("Car could not be created.");
    res.status(201).send(response);
  } catch (error) {
    console.log("Error during adding car: ", error);
    handle_error(res, error);
  }
};
