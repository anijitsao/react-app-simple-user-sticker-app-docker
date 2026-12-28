"use client";
import { useEffect, useState } from "react";

// components
import UserCard from "./UserCard";

// Server Actions
// import { fetchUsers } from "../actions/user.actions";
import Authenticate from "./Authenticate";

// Route Handler approach
import { fetchData } from "../../utils/api.utils";
import Link from "next/link";

const UsersList = () => {
  // Initial state and its modifier function
  const [userData, setUserData] = useState({
    allUsers: [],
    allUsersFetched: false,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Loading users...");

  // when the component is mounted get all users from back end
  useEffect(() => {
    const token = localStorage.getItem("jwt");
    // JWT tokens are sent through Browser HTTPOnly cookies.
    // we don't need the localStorage
    getAllUsers();
    setIsAuthenticated(Boolean(token));
  }, [currentIndex]);

  // get all the users
  const getAllUsers = async () => {
    try {
      if (!userData.allUsersFetched) {
        // uncomment the following line and its import at top for using Server Actions
        // const response = await fetchUsers(currentIndex, token);

        // using Route Handler way
        const result = await fetchData(`/users/${currentIndex}`, "GET");
        if (!result.ok) {
          const errorDetails = await result.json();
          throw new Error(errorDetails?.error.message || result.statusText);
        }
        let response = await result.json();

        response = response?.data?.users || [];
        console.log("response is here ", response);

        // handle unauthenticated cases
        if (response?.status == 401) {
          throw new Error(response.message);
        }

        // use call back style to stop the stale state problems
        setUserData(function (prevState) {
          return {
            ...prevState,
            allUsers:
              prevState.allUsers[0]?._id !== response[0]?._id
                ? [...prevState.allUsers, ...response]
                : [...prevState.allUsers],
            allUsersFetched: response.length === 0,
          };
        });
      }
    } catch (error) {
      console.log("Some Error occurred...", error);
      setIsAuthenticated(false);
      setLoadingMessage(error.message);
    }
  };

  const handleScroll = (e) => {
    const { scrollHeight, scrollTop, clientHeight } = e.target;
    const bottom = scrollHeight - parseInt(scrollTop) - clientHeight;
    // fixing for Chrome
    if (bottom <= 2) {
      console.log("Bottom reached");
      loadMoreUsers();
    }
  };

  const loadMoreUsers = () => {
    if (!userData.allUsersFetched) {
      // update the current index
      setCurrentIndex(
        currentIndex +
          Number(process.env.NEXT_PUBLIC_PERMISSIBLE_USERS_TO_SHOW),
      );
    }
  };

  // copying predefined number of users from the state
  const users = userData.allUsers;
  return (
    <section className="users-list" onScroll={handleScroll}>
      <Authenticate isAuthenticated={isAuthenticated} />
      {users?.length > 0
        ? users.map((user) => {
            return (
              <Link
                key={user._id}
                href={`/users/${user._id}`}
                className="link-item"
              >
                <UserCard {...user} />
              </Link>
            );
          })
        : loadingMessage}
    </section>
  );
};

export default UsersList;
