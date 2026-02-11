const { clients, now } = require('./dataStore');

class Client {
  static all() {
    return clients;
  }

  static findById(id) {
    return clients.find((client) => client.id === Number(id));
  }

  static create(payload) {
    const id = clients.length ? clients[clients.length - 1].id + 1 : 1;
    const record = {
      id,
      name: payload.name,
      email: payload.email || null,
      phone: payload.phone || null,
      created_at: now(),
      updated_at: now(),
    };
    clients.push(record);
    return record;
  }
}

module.exports = Client;
