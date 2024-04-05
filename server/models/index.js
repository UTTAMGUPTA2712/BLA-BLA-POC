exports.user_model = require("./user")
exports.ride_model = require("./ride")
exports.booking_model = require("./booking")
exports.car_model = require("./car")

exports.ride_to_user_association = this.ride_model.belongsTo(this.user_model, { as: 'driver', foreignKey: 'driver_id', targetKey: 'id' })
exports.user_to_ride_association = this.user_model.hasMany(this.ride_model, { as: 'rides', foreignKey: 'driver_id', sourceKey: 'id' })

exports.car_to_user_association = this.car_model.belongsTo(this.user_model, { as: 'owner', foreignKey: 'owner_id', targetKey: 'id' })
exports.user_to_car_association = this.user_model.hasMany(this.car_model, { as: 'cars', foreignKey: 'owner_id', sourceKey: 'id' })

exports.booking_to_user_association = this.booking_model.belongsTo(this.user_model, { as: 'user', foreignKey: 'user_id', targetKey: 'id' })
exports.user_to_booking_association = this.user_model.hasMany(this.booking_model, { as: 'bookings', foreignKey: 'user_id', sourceKey: 'id' })

exports.booking_to_ride_association = this.booking_model.belongsTo(this.ride_model, { as: 'ride', foreignKey: 'ride_id', targetKey: 'id' })
exports.ride_to_booking_association = this.ride_model.hasMany(this.booking_model, { as: 'bookings', foreignKey: 'ride_id', sourceKey: 'id' })