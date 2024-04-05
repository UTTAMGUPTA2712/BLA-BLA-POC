const { car_repository_obj } = require("../repositories/car-repositories");
const { transaction_repository_obj } = require("../repositories/transaction-repositories");
const { user_repository_obj } = require("../repositories/user-repositories");

/**
 * Validates and adjusts query parameters for filtering cars.
 * 
 * @param {Object} payload - The request payload containing query parameters.
 * @param {Object} payload.query - The request query parameters.
 * @returns {Object} - The modified payload with validated query parameters.
 */
exports.validating_query_parameters = async (payload) => {
  let { archive = false, car_ids = [] } = payload.query;

  // Convert archive string to a boolean
  if (archive === "true" || archive === true) payload.query.archive = true;
  else payload.query.archive = false;

  // Validate car_ids as an array
  if (car_ids && typeof car_ids === "string") {
    car_ids = car_ids.split(",");
    payload.query.car_ids = car_ids;
  } else if (car_ids && !Array.isArray(car_ids)) {
    payload.query.car_ids = [];
  }

  return payload;
};

/**
 * Retrieve a list of cars from the database based on specified filters.
 * 
 * @param {Object} payload - The request payload containing query parameters.
 * @param {Object} payload.query - The request query parameters.
 * @returns {Promise<Object>} - A Promise that resolves to an object containing the filtered list of cars and the total count.
 */
exports.get_filtered_cars = async (payload) => {
  payload = await this.validating_query_parameters(payload);
  let { name = "", car_ids = [], archive = false } = payload.query;

  return car_repository_obj.get_filtered_cars({ name, car_ids }, archive);
};

/**
 * Creates a new car in the database.
 * 
 * @param {Object} payload - The request payload containing the car object in the body.
 * @param {Object} payload.body - The request body containing the car object.
 * @returns {Promise<Object>} - A Promise that resolves to the created car object.
 */
exports.create_or_update_car = async (payload) => {
  const car = payload.body;
  const token = await payload.token;
  const transaction = await transaction_repository_obj.start_transaction();
  try {
    const response = await car_repository_obj.create_car({ ...car, owner_id: token.id }, transaction);

    // Commit the transaction after successful creation
    await transaction_repository_obj.commit_transaction(transaction);

    return response;
  } catch (err) {
    // Rollback the transaction in case of an error
    await transaction_repository_obj.rollback_transaction(transaction);
    throw err;
  }
};

/**
 * Retrieves an car from the database by ID.
 * 
 * @param {Object} payload - The request payload containing the car ID in params.
 * @param {Object} payload.params - The request params containing the car ID.
 * @returns {Promise<Object>} - A Promise that resolves to the retrieved car object.
 */
exports.get_car_by_id = async (payload) => {
  const { car_id } = payload.params;
  const response = await car_repository_obj.get_car_by_id(car_id);
  return response;
};
