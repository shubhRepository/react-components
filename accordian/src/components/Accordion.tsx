import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../styles.css";

interface Item {
  title: string;
  content: string;
}

type AccordionProps = {
  items: Item[];
};

type AccordionItemProps = {
  item: Item;
  isShowContent: boolean;
  onClick: () => void;
};

function AccordionItem({ item, isShowContent, onClick }: AccordionItemProps) {
  return (
    <div className="accordion-item" onClick={onClick}>
      <div className="accordion-title">
        {item.title}
        {isShowContent ? (
          <FaChevronUp className="icon" />
        ) : (
          <FaChevronDown className="icon" />
        )}
      </div>
      {isShowContent && <p className="accordion-content">{item.content}</p>}
    </div>
  );
}

function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  function handleOpenChange(clickIndex: number) {
    setOpenIndex((prevOpenIndex) =>
      prevOpenIndex === clickIndex ? -1 : clickIndex
    );
  }

  if (!items || items.length === 0) {
    return <p>No items available</p>;
  }

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <AccordionItem
          key={item.title}
          item={item}
          isShowContent={index === openIndex}
          onClick={() => handleOpenChange(index)}
        />
      ))}
    </div>
  );
}

export default Accordion;
