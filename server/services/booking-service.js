const { booking_repository_obj } = require("../repositories/booking-repositories");
const { ride_repository_obj } = require("../repositories/ride-repositories");
const { transaction_repository_obj } = require("../repositories/transaction-repositories");

/**
 * Validates and adjusts query parameters for filtering bookings.
 * 
 * @param {Object} payload - The request payload containing query parameters.
 * @param {Object} payload.query - The request query parameters.
 * @returns {Object} - The modified payload with validated query parameters.
 */
exports.validating_query_parameters = async (payload) => {
  let { archive = false, booking_ids = [] } = payload.query;

  // Convert archive string to a boolean
  if (archive === "true" || archive === true) payload.query.archive = true;
  else payload.query.archive = false;

  // Validate booking_ids as an array
  if (booking_ids && typeof booking_ids === "string") {
    booking_ids = booking_ids.split(",");
    payload.query.booking_ids = booking_ids;
  } else if (booking_ids && !Array.isArray(booking_ids)) {
    payload.query.booking_ids = [];
  }

  return payload;
};

/**
 * Retrieve a list of bookings from the database based on specified filters.
 * 
 * @param {Object} payload - The request payload containing query parameters.
 * @param {Object} payload.query - The request query parameters.
 * @returns {Promise<Object>} - A Promise that resolves to an object containing the filtered list of bookings and the total count.
 */
exports.get_filtered_bookings = async (payload) => {
  payload = await this.validating_query_parameters(payload);
  let { name = "", booking_ids = [], archive = false } = payload.query;

  return booking_repository_obj.get_filtered_bookings({ name, booking_ids }, archive);
};

/**
 * Creates a new booking in the database.
 * 
 * @param {Object} payload - The request payload containing the booking object in the body.
 * @param {Object} payload.body - The request body containing the booking object.
 * @returns {Promise<Object>} - A Promise that resolves to the created booking object.
 */
exports.create_booking = async (payload) => {
  const booking = payload.body;
  const token = await payload.token;
  const transaction = await transaction_repository_obj.start_transaction();
  try {
    booking.ride_id = booking.ride.id;

    const [affected_rows, ride] = await ride_repository_obj.edit_ride(booking.ride.uuid, { available_seats: booking.ride.available_seats - booking.seat }, transaction);
    delete booking.ride;
    const response = await booking_repository_obj.create_booking({ ...booking, user_id: token.id }, transaction);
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
 * Retrieves an booking from the database by ID.
 * 
 * @param {Object} payload - The request payload containing the booking ID in params.
 * @param {Object} payload.params - The request params containing the booking ID.
 * @returns {Promise<Object>} - A Promise that resolves to the retrieved booking object.
 */
exports.get_booking_by_id = async (payload) => {
  const { booking_id } = payload.params;
  const response = await booking_repository_obj.get_booking_by_id(booking_id);
  return response;
};
