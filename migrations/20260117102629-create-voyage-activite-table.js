'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Reservation', {
        voyageId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Voyages',
            key: 'id'
          },
          onDelete: 'CASCADE'
        },
        activiteId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Activites',
            key: 'id'
          },
          onDelete: 'CASCADE'
        },
        jour: {
          type: Sequelize.INTEGER
        },
        ordre: {
          type: Sequelize.INTEGER
        },
        estInclus: {
          type: Sequelize.BOOLEAN,
          defaultValue: true
        }

    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
