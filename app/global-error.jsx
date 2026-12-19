"use client";
import Image from "next/image";

export default function GlobalErrorPage({ error }) {
  return (
    <html>
      <body>
        <main className="global-error-container">
          <h1 className="error-message global-error-heading">Application Crashed!!</h1>
          <p>{error?.message || "Unexpected Error Occurred"}</p>
          <Image
            className="error-image"
            src="/images/error_gear.jpeg"
            alt="error-icon"
            loading="eager"
            width={400}
            height={700}
          />
        </main>
      </body>
    </html>
  );
}
