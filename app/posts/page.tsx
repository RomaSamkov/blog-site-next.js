import Link from "next/link";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default async function PostPage() {
  "use cache";
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await response.json();
  return (
    <div>
      <section>
        <h1>My First Post</h1>
        <p>This is the content of my first post.</p>
        <ul className="space-y-3">
          {posts.slice(0, 5).map((post) => (
            <li key={post.id} className="border-b border-zinc-300 pb-2">
              <Link href={`/posts/${post.id}`}>
                <h2 className="text-lg font-medium">
                  {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
                </h2>
              </Link>
              <p className="text-zinc-600">{post.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
