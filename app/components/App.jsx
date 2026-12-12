// components
import Title from "./Title";
import UsersList from "./UsersList";

// css
import "../styles/app.css";

export default function App() {
  return (
    /*
      As we have used JWT token for authorization we can't load Initial data for
      the UsersList component.

      If there is no token/auth involved we can use the Server Actions here to
      load Initial data and supply it to the UsersList component.
    */
    <main className="container">
      {/* including the Title as well as UsersList components */}
      <Title />
      <UsersList />
    </main>
  );
}
