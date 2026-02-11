const { packages, now } = require('./dataStore');

class TravelPackage {
  static all() {
    return packages;
  }

  static findById(id) {
    return packages.find((pkg) => pkg.id === Number(id));
  }

  static create(payload) {
    const id = packages.length ? packages[packages.length - 1].id + 1 : 1;
    const record = {
      id,
      name: payload.name,
      destination: payload.destination,
      hotel: payload.hotel,
      flight: payload.flight,
      activities: payload.activities || '',
      duration_days: Number(payload.duration_days),
      base_price: Number(payload.base_price),
      optional_extras: payload.optional_extras || [],
      created_at: now(),
      updated_at: now(),
    };
    packages.push(record);
    return record;
  }

  static update(id, payload) {
    const pkg = this.findById(id);
    if (!pkg) return null;

    Object.assign(pkg, payload, { updated_at: now() });
    return pkg;
  }
}

module.exports = TravelPackage;
