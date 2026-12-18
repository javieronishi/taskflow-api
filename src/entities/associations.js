import User from './user.entity.js';
import Task from './task.entity.js';

// Ambas direcciones de la relación usan la misma clave foránea en tasks.
User.hasMany(Task, {
  foreignKey: 'userId',
  as: 'tasks',
});

Task.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});
