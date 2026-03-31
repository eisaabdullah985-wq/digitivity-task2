const users = [];

const User = {
  create: (userData) => {
    users.push(userData);
    return userData;
  },

  findByUsername: (username) => {
    return users.find((u) => u.username === username);
  },

  findAll: () => {
    return users.map(({ password, ...u }) => u);
  }
};

module.exports = User;