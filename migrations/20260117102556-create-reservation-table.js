'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Reservation', {
      clientId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Clients',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      voyageId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Voyages',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      dateReservation: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      nombrePersonnes: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      prixTotal: {
        type: Sequelize.DECIMAL(10,2),
        allowNull: false
      },
      statut: {
        type: Sequelize.ENUM('Confirmée','En attente','Annulée'),
        defaultValue: 'En attente'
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
