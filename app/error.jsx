"use client";
import Image from "next/image";
import { useEffect } from "react";

export default function ErrorPage({ error }) {
  useEffect(() => {
    console.log("Error occurred...", error);
  }, [error]);

  return (
    <>
      <h3 className="error-message">Something went Wrong!!</h3>
      <Image
        className="error-image"
        src="/images/error.jpeg"
        alt="error-icon"
        loading="eager"
        width={600}
        height={400}
      />
    </>
  );
}
