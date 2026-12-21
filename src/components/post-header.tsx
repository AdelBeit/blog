import PostTitle from "./post-title";

type Props = {
  title: string;
  hiddenFields?: string[];
};

const PostHeader = ({ title, hiddenFields = [] }: Props) => {
  return <>{!hiddenFields.includes("title") && <PostTitle>{title}</PostTitle>}</>;
};

export default PostHeader;
