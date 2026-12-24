"use client";
// Route Handler approach
import { useState, useEffect } from "react";
import { fetchData } from "../../utils/api.utils";
import UserCard from "users/components/UserCard";
import Link from "next/link";

export default function IndividualUserPage({ params }) {
  const [user, setUser] = useState(null);
  const [loadingMessage, setLoadingMessage] = useState(
    "Loading user details...",
  );
  useEffect(() => {
    const token = localStorage.getItem("jwt");
    getUser(token);
  }, []);

  const getUser = async function (token) {
    try {
      const allParams = await params;
      setLoadingMessage("Loading user details...");
      // using Route Handler way
      const result = await fetchData(`/users/${allParams.id}`, "GET", token);
      if (!result.ok) {
        const errorDetails = await result.json();
        throw new Error(errorDetails?.error.message || result.statusText);
      }
      let response = await result.json();
      if (!response?.data?.user) {
        setLoadingMessage(`No user found with id ${allParams.id}`);
      }
      setUser(response.data.user);
    } catch (err) {
      console.log("Error", err);
      setLoadingMessage(`${err.name}: ${err.message}`);
    }
  };
  return (
    <div className="user-container">
      <Link href="/users" className="link-item">
        <i className="fa-solid fa-arrow-left-long arrow-icon"></i>
        <br/>
      </Link>
      {user ? <UserCard {...user} /> : loadingMessage}
    </div>
  );
}
