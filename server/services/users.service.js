// dependencies
import { MongoClient } from "../lib/mongo.client.js";
import { sendResponse } from "../utils/response.utils.js";
import {
  createConnectionToDB,
  closeConnectionToDB,
  selectDB,
} from "../utils/db.utils.js";

// logger
import { logger } from "../utils/logs.utils.js";

const {
  COLLECTION_USER_STICKER,
  SUCCESS,
  SERVER_ERR,
  RECORDS_LIMIT_TO_FETCH,
  URI_TO_CONNECT_MONGODB,
  DB_NAME,
} = process.env;

const getAllUsers = async (req, res) => {
  const connection = createConnectionToDB(MongoClient, URI_TO_CONNECT_MONGODB);

  try {
    const db = selectDB(connection, DB_NAME);
    const skipRecords = Number(req?.params?.records) || 0;
    // db call
    const data = await db
      .collection(COLLECTION_USER_STICKER)
      .find(
        {},
        { projection: { name: 1, designation: 1, _id: 1, password: 0 } },
      )
      .sort({ _id: 1 })
      .skip(skipRecords)
      .limit(Number(RECORDS_LIMIT_TO_FETCH))
      .toArray();

    console.log("data", data);
    let output = [...data];
    sendResponse(SUCCESS, output, res);
  } catch (error) {
    let output = { message: "FAILED", error: JSON.stringify(error) };
    logger.info("unable to get all the users", error);
    sendResponse(SERVER_ERR, output, res);
  } finally {
    await closeConnectionToDB(connection);
  }
};

// exports
export { getAllUsers };
