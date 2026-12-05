import { useEffect, useState } from "react";

// Constants
import Constants from "./Constants";

// components
import ShowUser from "./ShowUser";

const UsersList = () => {
  const allConstants = Constants();

  // Initial state and its modifier function
  const [userData, setUserData] = useState({
    allUsers: [],
    allUsersFetched: false,
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  // when the component is mounted get all users from back end
  useEffect(() => {
    getAllUsers();
  }, [currentIndex]);

  // get all the users
  const getAllUsers = async () => {
    try {
      if (!userData.allUsersFetched) {
        let url = allConstants.getAllUsers.replace("{records}", currentIndex);
        const result = await fetch(url, {
          method: allConstants.methods.GET,
        });

        // console.log("response is here ", result);
        if (!result.ok) {
          throw new Error("Unable to fetch users");
        }
        let response = await result.json();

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
      setCurrentIndex(currentIndex + allConstants.permissibleUsersToShow);
    }
  };

  const users = userData.allUsers;

  return (
    <section
      className="users-list"
      onScroll={handleScroll}
      data-testid="users-list-container"
    >
      {users?.length > 0
        ? users.map((user) => {
            return <ShowUser {...user} key={user._id} />;
          })
        : "Loading users..."}
    </section>
  );
};

export default UsersList;
