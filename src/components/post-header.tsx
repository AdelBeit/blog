import Avatar from "./avatar";
import PostTitle from "./post-title";
import type { Author } from "../interfaces/author";

type Props = {
  title: string;
  author: Author;
  hiddenFields?: string[];
};

const PostHeader = ({ title, author, hiddenFields = [] }: Props) => {
  return (
    <>
      {!hiddenFields.includes("title") && <PostTitle>{title}</PostTitle>}
      <div className="hidden md:block md:mb-12">
        <Avatar name={author.name} picture={author.picture} />
      </div>
      <div className="max-w-2xl mx-auto">
        <div className="block md:hidden mb-6">
          <Avatar name={author.name} picture={author.picture} />
        </div>
      </div>
    </>
  );
};

export default PostHeader;
