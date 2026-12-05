// local dependencies

const createConnectionToDB = (dbClient, url) => {
  return new dbClient(url);
};

const closeConnectionToDB = async (connection) => {
  await connection.close();
};

const selectDB = (connection, dbName) => {
  return connection.db(dbName);
};

export { createConnectionToDB, closeConnectionToDB, selectDB };
