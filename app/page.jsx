import { redirect } from "next/navigation";
export default function Page() {
  // redirect to the /users route from index page
  redirect("/users");
}
