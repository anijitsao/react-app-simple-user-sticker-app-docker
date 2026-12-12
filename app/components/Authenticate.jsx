"use client";

export default function Authenticate({ isAuthenticated }) {
  const authenticate = async () => {
    try {
      console.log("button clicked");
      const url = `${process.env.NEXT_PUBLIC_BASE_URL_SERVICE}/authenticate`;
      const response = await fetch(url, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Unable to fetch token");
      }

      const { data } = await response.json();
      localStorage.setItem("jwt", data.token);
      console.log("localStorage acc", localStorage.getItem("max"));
    } catch (err) {
      console.log("Error while fetching JWT", err);
    }
  };

  return (
    <>
      {isAuthenticated ? (
        <h5 className="authenticate-button authenticate-success">
          Authenticated
        </h5>
      ) : (
        <button
          className="authenticate-button authenticate-failure"
          onClick={authenticate}
        >
          Authenticate
        </button>
      )}
    </>
  );
}
