import { Suspense } from "react";
import { notFound } from "next/navigation";

type PostPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function PostPage({ params }: PostPageProps) {
  return (
    <Suspense
      fallback={<p className="px-4 py-8 text-zinc-600">Loading post...</p>}
    >
      {params.then(({ id }) => (
        <PostContent id={id} />
      ))}
    </Suspense>
  );
}

async function PostContent({ id }: { id: string }) {
  const post = await getPost(id);
  if (!post.id) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <div className="px-4 py-8 sm:px-6 sm:py-10">
        <h1 className="text-3xl font-bold">
          {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
        </h1>
        <p className="mt-4 text-lg text-zinc-600">
          {post.body.charAt(0).toUpperCase() + post.body.slice(1)}
        </p>
      </div>
    </article>
  );
}

async function getPost(id: string) {
  "use cache";
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );
  return response.json();
}
