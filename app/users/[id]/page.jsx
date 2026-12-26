import Link from "next/link";
import UserCard from "users/components/UserCard";
import { fetchUserById } from "actions/user.actions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function IndividualUserPage({ params }) {
  try {
    const allParams = await params;

    // accessing the cookies
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      throw {
        name: "JWTError",
        message: "Please click the back button and authenticate",
      };
    }
    // check if the id is of correct format
    const pattern = /^[a-f0-9]{24}$/i;
    if (!pattern.test(allParams.id)) {
      throw {
        name: "BSONError",
        message:
          "input must be a 24 character hex string, 12 byte Uint8Array, or an integer",
      };
    }
    const result = await fetchUserById(allParams.id, token);

    // catch the error if any
    if (result.error) {
      const { name, message } = result.error;
      throw { name, message };
    }
    let user = result;
    // console.log("User Details", user);
    return (
      <div className="user-container">
        <Link href="/users" className="link-item">
          <i className="fa-solid fa-arrow-left-long arrow-icon"></i>
          <br />
        </Link>
        {user && <UserCard {...user} />}
      </div>
    );
  } catch (err) {
    console.log("Error", err);
    let errorMsg = `${err.name}: ${err.message}`;
    return (
      <div className="user-container">
        <Link href="/users" className="link-item">
          <i className="fa-solid fa-arrow-left-long arrow-icon"></i>
          <br />
        </Link>
        <p className="error-message">{errorMsg}</p>
      </div>
    );
  }
}
