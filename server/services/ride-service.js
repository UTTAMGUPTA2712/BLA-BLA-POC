const { ride_repository_obj } = require("../repositories/ride-repositories");
const { transaction_repository_obj } = require("../repositories/transaction-repositories");

/**
 * Validates and adjusts query parameters for filtering rides.
 * 
 * @param {Object} payload - The request payload containing query parameters.
 * @param {Object} payload.query - The request query parameters.
 * @returns {Object} - The modified payload with validated query parameters.
 */
exports.validating_query_parameters = async (payload) => {
  let { archive = false, ride_ids = [], } = payload.query;

  // Convert archive string to a boolean
  if (archive === "true" || archive === true) payload.query.archive = true;
  else payload.query.archive = false;

  // Validate ride_ids as an array
  if (ride_ids && typeof ride_ids === "string") {
    ride_ids = ride_ids.split(",");
    payload.query.ride_ids = ride_ids;
  } else if (ride_ids && !Array.isArray(ride_ids)) {
    payload.query.ride_ids = [];
  }

  return payload;
};

/**
 * Retrieve a list of rides from the database based on specified filters.
 * 
 * @param {Object} payload - The request payload containing query parameters.
 * @param {Object} payload.query - The request query parameters.
 * @returns {Promise<Object>} - A Promise that resolves to an object containing the filtered list of rides and the total count.
 */
exports.get_filtered_rides = async (payload) => {
  payload = await this.validating_query_parameters(payload);
  const token = await payload.token;
  let { name = "", ride_ids = [], archive = false, start, end, datetime, seat } = payload.query;

  return ride_repository_obj.get_filtered_rides(token.id, { name, ride_ids, start, end, datetime, seat }, archive);
};

/**
 * Creates a new ride in the database.
 * 
 * @param {Object} payload - The request payload containing the ride object in the body.
 * @param {Object} payload.body - The request body containing the ride object.
 * @returns {Promise<Object>} - A Promise that resolves to the created ride object.
 */
exports.create_ride = async (payload) => {
  const ride = payload.body;
  const token = await payload.token;
  const transaction = await transaction_repository_obj.start_transaction();
  try {
    const response = await ride_repository_obj.create_ride({ ...ride, driver_id: token.id }, transaction);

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
 * Retrieves an ride from the database by ID.
 * 
 * @param {Object} payload - The request payload containing the ride ID in params.
 * @param {Object} payload.params - The request params containing the ride ID.
 * @returns {Promise<Object>} - A Promise that resolves to the retrieved ride object.
 */
exports.get_ride_by_id = async (payload) => {
  const { ride_id } = payload.params;
  const response = await ride_repository_obj.get_ride_by_id(ride_id);
  return response;
};
