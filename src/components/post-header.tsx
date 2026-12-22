import CoverImage from "./cover-image";
import PostTitle from "./post-title";

type Props = {
  title: string;
  coverImage?: string;
  hiddenFields?: string[];
};

const PostHeader = ({ title, coverImage, hiddenFields = [] }: Props) => {
  return (
    <>
      {!hiddenFields.includes("title") && <PostTitle>{title}</PostTitle>}
      {coverImage && (
        <div className="mb-8 md:mb-16 sm:mx-0">
          <CoverImage title={title} src={coverImage} />
        </div>
      )}
    </>
  );
};

export default PostHeader;
