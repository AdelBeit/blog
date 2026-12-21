import PostPreview from "./post-preview";

type Props = {
  posts: { slug: string; title: string; date: string; tags: string[] }[];
};

const MoreStories = ({ posts }: Props) => {
  return (
    <section className="relative w-full">
      <div className="relative flex flex-col w-full gap-5">
        {posts.map((post) => (
          <PostPreview key={post.slug} {...post} />
        ))}
      </div>
    </section>
  );
};

export default MoreStories;
