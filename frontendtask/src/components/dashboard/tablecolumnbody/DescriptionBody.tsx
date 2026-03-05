import { Tooltip } from "primereact/tooltip";
import { useEffect, useRef, useState } from "react";
import "../dashboard.scss"
export const DescriptionBody = ({ description }: { description: string }) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  const checkTruncate = () => {
    const el = textRef.current;
    if (!el) return;

    setIsTruncated(el.scrollHeight > el.clientHeight);
  };

  useEffect(() => {
    checkTruncate(); // initial check

    window.addEventListener("resize", checkTruncate);

    return () => window.removeEventListener("resize", checkTruncate);
  }, [description]);

  return (
    <>
      {isTruncated && textRef.current && (
        <Tooltip
          target={textRef}
          content={description}
          className="custom-tooltip"
          position="top"
          event='both'
        //   hideDelay={50000}
        
        />
      )}

      <div
        ref={textRef}
        className="description-body"
      >
        {description}
      </div>
    </>
  );
};
