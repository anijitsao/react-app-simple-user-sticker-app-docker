// dependencies

import { sendResponse } from "../utils/response.utils.js";
import {
  createConnectionToDB,
  closeConnectionToDB,
  selectDB,
} from "../utils/db.utils.js";

// logger
import { logger } from "../utils/logs.utils.js";

const { COLLECTION_USER_STICKER, SUCCESS, SERVER_ERR, RECORDS_LIMIT_TO_FETCH } =
  process.env;

const getAllUsers = async (req, res) => {
  const dbClient = createConnectionToDB();

  try {
    const db = selectDB(dbClient);
    const skipRecords = Number(req?.params?.records) || 0;
    // db call
    const data = await db
      .collection(COLLECTION_USER_STICKER)
      .find({})
      .sort({ _id: 1 })
      .skip(skipRecords)
      .limit(Number(RECORDS_LIMIT_TO_FETCH))
      .toArray();

    let output = data.length > 0 ? [...data] : [];
    sendResponse(SUCCESS, output, res);
  } catch (error) {
    let output = { message: "FAILED", error: JSON.stringify(error) };
    console.log("Error while fetch: ", error);
    logger.info("unable to get all the users", error);
    sendResponse(SERVER_ERR, output, res);
  } finally {
    await closeConnectionToDB(dbClient);
  }
};

// exports
export { getAllUsers };
