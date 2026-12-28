export async function fetchData(url, method, token, cache = "no-store", data) {
  url = `${process.env.NEXT_PUBLIC_BASE_URL_SERVICE}${url}`;
  let config = {
    method,
    credentials: "include",
    cache, // Next JS supports no-store, force-cache and {next: {revalidate:60}}
    headers: {
      "content-type": "application/json",
      // authorization: `Bearer ${token || ""}`,
    },
  };

  if (data) {
    config["body"] = JSON.stringify(data);
  }

  const response = await fetch(url, config);

  return response;
}
