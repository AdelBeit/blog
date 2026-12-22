import DateFormatter from "./date-formatter";
import PostTitle from "./post-title";

type Props = {
  title: string;
  date: string;
  hiddenFields?: string[];
};

const PostHeader = ({ title, date, hiddenFields = [] }: Props) => {
  return (
    <>
      {!hiddenFields.includes("title") && <PostTitle>{title}</PostTitle>}
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 text-lg">
          <DateFormatter dateString={date} />
        </div>
      </div>
    </>
  );
};

export default PostHeader;
