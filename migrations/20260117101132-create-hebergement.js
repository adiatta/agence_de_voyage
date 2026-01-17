'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Hebergements', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nom: {
        type: Sequelize.STRING
      },
      type: {
        type: Sequelize.ENUM(
          'Hôtel','Auberge','Camping','Appartement','Villa'
        )
      },
      categorie: {
        type: Sequelize.ENUM(
          'Économique','Standard','Confort','Luxe'
        )
      },
      adresse: {
        type: Sequelize.STRING
      },
      nombreEtoiles: {
        type: Sequelize.INTEGER,
        validate: {
          min: 1,
          max: 5
        }
      },
      equipements: {
        type: Sequelize.TEXT
      },
      prixNuit: {
        type: Sequelize.DECIMAL(8,2),
        validate: { min: 0 }
      },
      destinationId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Destinations',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Hebergements');
  }
};