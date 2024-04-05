/* eslint-disable snakecasejs/snakecasejs */
const { sequelize } = require("../config").db_connection;
const { DataTypes } = require("sequelize");

const car_model = sequelize.define(
  "car",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notNull: {
          msg: "Name is required."
        },
        notEmpty: {
          msg: "Name is required."
        }
      }
    },
    model: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notNull: {
          msg: "Model is required."
        },
        notEmpty: {
          msg: "Model is required."
        }
      }
    },
    car_number: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: {
        msg: "Car number already exists."
      },
      validate: {
        notNull: {
          msg: "Car number is required."
        },
        notEmpty: {
          msg: "Car number is required."
        }
      }
    },
    features: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notNull: {
          msg: "Features is required."
        },
        notEmpty: {
          msg: "Features is required."
        }
      }
    },
    owner_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "user",
        key: "id",
      },
    },
  },
  {
    paranoid: true,
    timestamps: true,
    underscored: true,
    tableName: "car",
    createdAt: "created_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
  }
);

module.exports = car_model;
