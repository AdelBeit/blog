import { type ReactNode, useCallback, useEffect, useState } from "react";
import ProgressBlock from "./ProgressBlock";
import styles from "./BlogCard.module.css";
import cs from "classnames";
import BlogCardFrame from "./BlogCardFrame";
import isVisible from "../../lib/isVisible";

type Props = {
  children?: ReactNode;
  showProgress?: boolean;
};

const BlogCard = ({ showProgress = false, children }: Props) => {
  const [blogCard, setBlogCard] = useState<HTMLElement | null>(null);
  const [pageNode, setPageNode] = useState<HTMLElement | null>(null);
  const [activeBlocks, setActiveBlocks] = useState(0);
  const TOTAL_READ_BLOCKS = 50;

  const enableScroll = useCallback(
    (node: HTMLElement) => (node.style.overflowY = "scroll"),
    []
  );
  const disableScroll = useCallback(
    (node: HTMLElement) => (node.style.overflowY = "hidden"),
    []
  );
  const handleScroll = () => {
    if (blogCard && isVisible(blogCard)) {
      enableScroll(blogCard);
      const progress = document.querySelector("#progress");
      if (!progress) return;
      const currScrollPercentage = parseInt(
        getComputedStyle(progress).getPropertyValue("--scrolled")
      );
      setActiveBlocks(currScrollPercentage / (100 / TOTAL_READ_BLOCKS));
    } else {
      // disableScroll(blogCard);
    }
  };

  const cardRef = useCallback((node: HTMLElement | null) => {
    if (node && showProgress) {
      const page = document.querySelector<HTMLElement>("#_page_container");
      const card = page?.querySelector<HTMLElement>(".overflow-y-scroll");
      const progress = document.querySelector<HTMLElement>("#progress");
      if (!page || !card || !progress) return;
      setBlogCard(node);
      setPageNode(page);
      card.style.setProperty("scroll-timeline", "--blog-scroll y");
      progress.style.setProperty("animation-timeline", "--blog-scroll");
    }
  }, []);
  useEffect(() => {
    if (!blogCard) return;
    blogCard.addEventListener("scroll", handleScroll);
    return () => blogCard.removeEventListener("scroll", handleScroll);
  }, [blogCard]);
  useEffect(() => {
    if (!pageNode) return;
    pageNode.addEventListener("scroll", handleScroll);
    return () => pageNode.removeEventListener("scroll", handleScroll);
  }, [pageNode]);
  return (
    <div className={cs(styles["subcontainer"], "relative w-full h-full")}>
      <BlogCardFrame
        outerClasses={cs(
          "z-[2] lg:pb-[10px] sm:pb-0",
          styles["card_graphic_wrapper"]
        )}
        innerClasses={cs(styles["card_graphic"])}
      />
      <div
        className={cs(
          "absolute flex flex-col-reverse inset-x-0 z-[5] h-full pt-[10px] lg:pb-[20px] pb-[8px] mx-[2%] mr-[2%] max-[425px]:mr-[5%] max-[1800px]:mr-[3%] gap-[10px] md:gap-[20px]"
        )}
      >
        <div
          id="progress_container"
          className={cs(
            "relative flex flex-row items-center z-[10]",
            !showProgress && "invisible"
          )}
        >
          {[...Array(TOTAL_READ_BLOCKS)].map((v, _i) => (
            <ProgressBlock
              index={_i}
              key={_i}
              active={_i + 1 <= activeBlocks}
            />
          ))}
        </div>
        <div
          ref={cardRef}
          className="w-full h-full overflow-y-scroll hide_scroll"
        >
          <div
            className="invisible fixed top-50 w-fit z-[11]"
            id="progress"
          ></div>
          {children}
        </div>
      </div>
    </div>
  );
};
export default BlogCard;
