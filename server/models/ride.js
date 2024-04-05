/* eslint-disable snakecasejs/snakecasejs */
const { sequelize } = require("../config").db_connection;
const { DataTypes } = require("sequelize");

const ride_model = sequelize.define(
  "ride",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
    },
    driver_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "user",
        key: "id",
      },
    },
    start: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notNull: {
          msg: "Start is required."
        },
        notEmpty: {
          msg: "Start is required."
        }
      }
    },
    end: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notNull: {
          msg: "End is required."
        },
        notEmpty: {
          msg: "End is required."
        }
      }
    },
    seat: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Seat is required."
        },
        notEmpty: {
          msg: "Seat is required."
        },
        validate(value) {
          if (value < 1) {
            throw new Error("Seat must be greater than 0")
          }
          if (value > 4) {
            throw new Error("Seat must be less than 4")
          }
        }
      }
    },
    available_seats: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Price is required."
        },
        notEmpty: {
          msg: "Price is required."
        },
        validate(value) {
          if (value < 1) {
            throw new Error("Price must be greater than 0")
          }
        }
      }
    },
    datetime: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notNull: {
          msg: "Datetime is required."
        },
        notEmpty: {
          msg: "Datetime is required."
        },
        isDate: {
          msg: "Datetime must be a date."
        }
      }
    },
    additional_stops: {
      type: DataTypes.ARRAY(DataTypes.STRING(100)),
    },
  },
  {
    paranoid: true,
    timestamps: true,
    underscored: true,
    tableName: "ride",
    createdAt: "created_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
  }
);

module.exports = ride_model;
