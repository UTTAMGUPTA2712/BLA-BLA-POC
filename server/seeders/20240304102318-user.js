'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('user', [{
      uuid: "f7b3e3e0-3e3e-11ec-8d3d-0242ac130003",
      name: "admin",
      email: "nmp",
      title: "admin",
      status: "active",
      password: "admin",
      created_at: new Date(),
      updated_at: new Date()
    }]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('user', null, {});
  }
};
