import Image from "next/image";

/*
  Loading Page will come if there is some delay in the UI route.
  Next JS uses Suspense and stream to load this loading page.

  However, it will not come when there is API delay
  For API delay please use separate useState() and loading icon/message
*/
export default function Loading() {
  return (
    <Image
      src="/images/loading.gif"
      alt="Loading"
      width={100}
      height={100}
      unoptimized
    />
  );
}
