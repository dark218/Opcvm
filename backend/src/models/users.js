module.exports = (sequelize, DataTypes) => {
  return sequelize.define('users', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    active: {
      type: DataTypes.INTEGER,
    },
    password: {
      type: DataTypes.STRING(255),
    },
    email: {
      type: DataTypes.STRING(255),
    },
    nom: {
      type: DataTypes.STRING(255),
    },
    prenoms: {
      type: DataTypes.STRING(255),
    },
    denomination: {
      type: DataTypes.STRING(255),
    },
    pays: {
      type: DataTypes.STRING(255),
    },
    typeusers: {
      type: DataTypes.STRING(255),
    },
    typeusers_id: {
      type: DataTypes.STRING(255),
    },
    password_set_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    failed_attempts: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    locked_until: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    reset_token_hash: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    reset_token_expires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    refresh_token_hash: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    last_login_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  }, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  });
};
