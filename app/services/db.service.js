// dependencies

import {
  createConnectionToDB,
  closeConnectionToDB,
  selectDB,
  convertToObjectId,
} from "@/utils/db.utils.js";

// logger import as older relative path ../ style
// import { logger } from "../utils/logs.utils.js";

// logger import using Next JS @/ style
import { logger } from "@/utils/logs.utils.js";

const { COLLECTION_USER_STICKER, SUCCESS, SERVER_ERR, RECORDS_LIMIT_TO_FETCH } =
  process.env;

const getAllUsers = async (skipRecords) => {
  const dbClient = createConnectionToDB();

  try {
    const db = selectDB(dbClient);

    // db call
    const data = await db
      .collection(COLLECTION_USER_STICKER)
      .find({}, { projection: { name: 1, designation: 1, _id: 1 } })
      .sort({ _id: 1 })
      .skip(skipRecords)
      .limit(Number(RECORDS_LIMIT_TO_FETCH))
      .toArray();

    let output = data.length > 0 ? [...data] : [];
    return output;
  } catch (error) {
    logger.error(`${error.name}: ${error.message}`);
    throw new Error(`${error.name}: ${error.message}`);
  } finally {
    await closeConnectionToDB(dbClient);
  }
};

// get user by id
const getUserById = async (userId) => {
  const dbClient = createConnectionToDB();

  try {
    const db = selectDB(dbClient);

    // db call
    const data = await db
      .collection(COLLECTION_USER_STICKER)
      .findOne(
        { _id: convertToObjectId(userId) },
        { projection: { name: 1, designation: 1, _id: 1 } },
      );

    let output = data ? { ...data, _id: String(data._id) } : null;

    console.log("user found", output);
    if (!output) {
      throw { name: "NotFoundError", message: "User not found" };
    }
    return output;
  } catch (error) {
    const { name, message } = error;
    logger.error(`${name}: ${message}`);
    throw { name, message };
  } finally {
    await closeConnectionToDB(dbClient);
  }
};

// exports
export { getAllUsers, getUserById };
