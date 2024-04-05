const { booking_model, booking_to_ride_association } = require("../models");
const { sequelize } = require("../config/db_connection");
const { base_repository } = require("./base-repositories");
const { Op, Sequelize } = require("sequelize");

/**
 * Repository class for handling operations related to bookings in the database.
 * Extends the base repository class.
 */
class booking_repository extends base_repository {
  /**
   * Constructor for booking_repository class.
   * @param {Object} payload - The payload containing database connection and model information.
   */
  constructor(payload) {
    super(payload);

  }

  /**
   * Retrieves a paginated list of bookings based on specified filters.
   * 
   * @param {Object} filters - The object containing filter criteria.
   * @param {string} filters.name - The name of the booking.
   * @param {string} filters.status - The status of the booking.
   * @param {string[]} filters.institute - The array of booking institute abbreviations.
   * @param {Object} options - Additional options for ordering and pagination.
   * @param {string} options.order_type - The order type for the returned list of bookings (ascending or descending).
   * @param {string} options.order_column - The column name according to which ordering should take place.
   * @param {number} options.offset - The number of bookings to skip before selecting records.
   * @param {number} options.limit - The total number of bookings to be returned.
   * @param {boolean} archive - The soft delete option.
   * @returns {Promise<Object>} - A Promise that resolves to an object containing the filtered list of bookings and the total count.
   */
  async get_filtered_bookings({ name, booking_ids }, archive) {
    let criteria = {};
    let paranoid = true;
    // const attributes = { exclude: ["id"] };

    if (name) criteria.booking_name = { [Op.iLike]: `%${name}%` };
    if (booking_ids && booking_ids.length) criteria.uuid = { [Op.in]: booking_ids };
    if (archive && JSON.parse(archive)) paranoid = false;

    return this.find_and_count_all(criteria, [], paranoid, {});
  }

  /**
   * Creates a new booking in the database.
   * 
   * @param {Object} booking - The booking object to be created.
   * @param {Object} transaction - The transaction object for the operation.
   * @returns {Promise<Object>} - A Promise that resolves to the created booking object.
   */
  async create_booking(booking, transaction) {
    let options = {
      transaction,
    };

    return this.create(booking, options);
  }

  /**
   * Retrieves an booking from the database by ID.
   * 
   * @param {string} booking_id - The ID of the booking to retrieve.
   * @param {boolean} paranoid - The flag to indicate whether to include soft-deleted records.
   * @returns {Promise<Object>} - A Promise that resolves to the retrieved booking object.
   */
  async get_booking_by_id(booking_id, paranoid = true) {
    let criteria = { uuid: booking_id };
    // const attributes = { exclude: ["id"] };

    return this.find_one(criteria, [], paranoid, {});
  }

  /**
   * Retrieves all column names for the booking model.
   * @returns {Promise<Array>} - A Promise that resolves to an array containing all column names for the booking model.
   */
  async all_columns() {
    return this.all_columns_name();
  }
}

module.exports = {
  booking_repository_obj: new booking_repository({
    db_connection: sequelize,
    model: booking_model,
  }),
};
