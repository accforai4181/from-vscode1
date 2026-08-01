import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <Link href="/about"> Go To About</Link> <br />
      <Link href="/products/1">Product 1</Link>
      <Link href="/products/2">Product 2</Link>
      <Link href="/products/3">Product 3</Link>
      <a href="https://www.pinterest.com/pin/120541727522655394/">Pintrest</a>
    </div>
  );
}
