import cs from "classnames";
import styles from "./TagChip.module.css";

type Props = {
  name: string;
};

const TagChip = ({ name }: Props) => {
  return (
    <span
      className={cs(
        styles["container"],
        styles["neon_text"],
        styles["pulsate"],
        "rounded p-1"
      )}
    >
      {name}
    </span>
  );
};
export default TagChip;
