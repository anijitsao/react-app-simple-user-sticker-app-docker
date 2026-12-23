import { redirect } from "next/navigation";
export default function IndexPage() {
  // redirect to the /users route from index page
  redirect("/users");
}
