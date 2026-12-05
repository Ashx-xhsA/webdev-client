import "@/app/labs/lab2/tailwind/utilities.css";
import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      <p>
        Programming MongoDB with Mongoose. These demos call the Express server
        routes under <code>/lab6</code>, which use Mongoose when{" "}
        <code>DATABASE_CONNECTION_STRING</code> is set.
      </p>
      <Connection />
      <Todos />
      <Users />
    </div>
  );
}
