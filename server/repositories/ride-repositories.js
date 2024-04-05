const { ride_model, ride_to_booking_association, user_to_car_association, ride_to_user_association } = require("../models");
const { sequelize } = require("../config/db_connection");
const { base_repository } = require("./base-repositories");
const { Op } = require("sequelize");

/**
 * Repository class for handling operations related to rides in the database.
 * Extends the base repository class.
 */
class ride_repository extends base_repository {
  /**
   * Constructor for ride_repository class.
   * @param {Object} payload - The payload containing database connection and model information.
   */
  constructor(payload) {
    super(payload);
  }

  /**
   * Retrieves a paginated list of rides based on specified filters.
   * 
   * @param {Object} filters - The object containing filter criteria.
   * @param {string} filters.name - The name of the ride.
   * @param {string} filters.status - The status of the ride.
   * @param {string[]} filters.institute - The array of ride institute abbreviations.
   * @param {Object} options - Additional options for ordering and pagination.
   * @param {string} options.order_type - The order type for the returned list of rides (ascending or descending).
   * @param {string} options.order_column - The column name according to which ordering should take place.
   * @param {number} options.offset - The number of rides to skip before selecting records.
   * @param {number} options.limit - The total number of rides to be returned.
   * @param {boolean} archive - The soft delete option.
   * @returns {Promise<Object>} - A Promise that resolves to an object containing the filtered list of rides and the total count.
   */
  async get_filtered_rides(user_id, { name, ride_ids, start, end, datetime, seat }, archive) {
    let criteria = {
      // driver_id: { [Op.ne]: user_id } 
    };
    let paranoid = true;
    const attributes = { exclude: ["id"] };

    if (name) criteria.ride_name = { [Op.iLike]: `%${name}%` };
    if (ride_ids && ride_ids.length) criteria.uuid = { [Op.in]: ride_ids };
    if (start) { criteria.start = { [Op.eq]: start }; }
    if (end) {
      criteria[Op.or] = [
        { end: { [Op.eq]: end } },
        { additional_stops: { [Op.contains]: [end] } }
      ];
    }

    if (datetime) {
      let startDatetime = new Date(datetime);
      startDatetime.setHours(startDatetime.getHours() - 12);

      let endDatetime = new Date(datetime);
      endDatetime.setHours(endDatetime.getHours() + 12);

      criteria.datetime = { [Op.between]: [startDatetime, endDatetime] };
    }

    if (seat) criteria.seat = { [Op.gte]: seat };
    if (archive && JSON.parse(archive)) paranoid = false;

    return this.find_and_count_all(criteria, [], paranoid, attributes);
  }

  /**
   * Creates a new ride in the database.
   * 
   * @param {Object} ride - The ride object to be created.
   * @param {Object} transaction - The transaction object for the operation.
   * @returns {Promise<Object>} - A Promise that resolves to the created ride object.
   */
  async create_ride(ride, transaction) {
    let options = {
      transaction
    };
    const ride_obj = { ...ride, available_seats: ride.seat }
    return this.create(ride_obj, options);
  }

  async get_ride_by_id(id) {
    let criteria = {
      uuid: { [Op.eq]: id }
    };
    const include = [
      {
        association: ride_to_booking_association
      },
      {
        association: ride_to_user_association,
        include: [
          {
            association: user_to_car_association
          }
        ]
      }
    ]
    return this.find_one(criteria, include);
  }

  async edit_ride(ride_id, ride, transaction) {
    const criteria = {
      uuid: { [Op.eq]: ride_id }
    }
    return this.update(criteria, ride, [], transaction);
  }

  /**
 * 
 * Retrieves all column names for the ride model.
 * @returns {Promise<Array>} - A Promise that resolves to an array containing all column names for the ride model.
 */
  async all_columns() {
    return this.all_columns_name();
  }
}

module.exports = {
  ride_repository_obj: new ride_repository({
    db_connection: sequelize,
    model: ride_model,
  }),
};
