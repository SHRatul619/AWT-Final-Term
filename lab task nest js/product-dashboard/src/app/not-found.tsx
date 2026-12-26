import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The product or page you requested does not exist.</p>
      <Link href="/products">Back to products</Link>
    </div>
  );
}
