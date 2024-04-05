/* eslint-disable snakecasejs/snakecasejs */
const { sequelize } = require("../config").db_connection;
const { DataTypes } = require("sequelize");

const booking_model = sequelize.define(
  "booking",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    ride_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "ride",
        key: "id",
      },
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "user",
        key: "id",
      },
    },
    seat:{
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Seat is required."
        },
        notEmpty: {
          msg: "Seat is required."
        },
        min: {
          args: [1],
          msg: "Seat must be greater than 0."
        }
      }
    },
    status: {
      type: DataTypes.ENUM("pending", "approved", "completed", "rejected"),
      allowNull: false,
      defaultValue: "pending",
      validate: {
        notNull: {
          msg: "Status is required."
        },
        notEmpty: {
          msg: "Status is required."
        },
        isIn: {
          args: [["pending", "approved", "completed", "rejected"]],
          msg: "Invalid status."
        }
      }
    },
  },
  {
    paranoid: true,
    timestamps: true,
    underscored: true,
    tableName: "booking",
    createdAt: "created_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
  }
);

module.exports = booking_model;
