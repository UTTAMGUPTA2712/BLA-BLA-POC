const { car_model } = require("../models");
const { sequelize } = require("../config/db_connection");
const { base_repository } = require("./base-repositories");
const { Op, Sequelize } = require("sequelize");

/**
 * Repository class for handling operations related to cars in the database.
 * Extends the base repository class.
 */
class car_repository extends base_repository {
  /**
   * Constructor for car_repository class.
   * @param {Object} payload - The payload containing database connection and model information.
   */
  constructor(payload) {
    super(payload);
  }

  /**
   * Retrieves a paginated list of cars based on specified filters.
   * 
   * @param {Object} filters - The object containing filter criteria.
   * @param {string} filters.name - The name of the car.
   * @param {string} filters.status - The status of the car.
   * @param {string[]} filters.institute - The array of car institute abbreviations.
   * @param {Object} options - Additional options for ordering and pagination.
   * @param {string} options.order_type - The order type for the returned list of cars (ascending or descending).
   * @param {string} options.order_column - The column name according to which ordering should take place.
   * @param {number} options.offset - The number of cars to skip before selecting records.
   * @param {number} options.limit - The total number of cars to be returned.
   * @param {boolean} archive - The soft delete option.
   * @returns {Promise<Object>} - A Promise that resolves to an object containing the filtered list of cars and the total count.
   */
  async get_filtered_cars({ name, car_ids }, archive) {
    let criteria = {};
    let paranoid = true;
    const attributes = { exclude: ["id"] };

    if (name) criteria.car_name = { [Op.iLike]: `%${name}%` };
    if (car_ids && car_ids.length) criteria.uuid = { [Op.in]: car_ids };
    if (archive && JSON.parse(archive)) paranoid = false;

    return this.find_and_count_all(criteria, [], paranoid, attributes);
  }

  /**
   * Creates a new car in the database.
   * 
   * @param {Object} car - The car object to be created.
   * @param {Object} transaction - The transaction object for the operation.
   * @returns {Promise<Object>} - A Promise that resolves to the created car object.
   */
  async create_car(car, transaction) {
    let options = {
      transaction
    };
    return this.create(car, options);
  }

  /**
   * Retrieves an car from the database by ID.
   * 
   * @param {string} car_id - The ID of the car to retrieve.
   * @param {boolean} paranoid - The flag to indicate whether to include soft-deleted records.
   * @returns {Promise<Object>} - A Promise that resolves to the retrieved car object.
   */
  async get_car_by_id(car_id, paranoid = true) {
    let criteria = { uuid: car_id };
    const attributes = { exclude: ["id"] };

    return this.find_one(criteria, [], paranoid, attributes);
  }

  /**
 * Retrieves an car from the database by ID.
 * 
 * @param {string} car_id - The ID of the car to retrieve.
 * @param {boolean} paranoid - The flag to indicate whether to include soft-deleted records.
 * @returns {Promise<Object>} - A Promise that resolves to the retrieved car object.
 */
  async get_car_by_email_and_password(email, password, paranoid = true) {
    let criteria = { email, password };
    const attributes = { exclude: ["id"] };

    return this.find_one(criteria, [], paranoid, attributes);
  }


  /**
   * Retrieves all column names for the car model.
   * @returns {Promise<Array>} - A Promise that resolves to an array containing all column names for the car model.
   */
  async all_columns() {
    return this.all_columns_name();
  }
}

module.exports = {
  car_repository_obj: new car_repository({
    db_connection: sequelize,
    model: car_model,
  }),
};
