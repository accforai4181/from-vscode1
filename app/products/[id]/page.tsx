import Link from "next/link";

const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Ahmed" },
  { id: 3, name: "Sara" },
];

export default function ProductPage() {
  return (
    <div>
      <h1>Product Detail Page</h1>

      <h2>Users List</h2>

      {users.map((user) => (
        <div key={user.id}>
          <Link href={`/users/${user.id}+`}>
            {user.name}
          </Link>
        </div>
      ))}

    </div>
  );
}