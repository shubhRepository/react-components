import { useState } from "react";
import styles from "./chipsInput.module.css";

interface Tag {
  id: number;
  value: string;
}

function ChipsInput() {
  const [value, setValue] = useState<string>("");

  const [tags, setTags] = useState<Tag[]>([]);

  function handleOnChange(event: React.ChangeEvent<HTMLInputElement>): void {
    setValue(event.target.value);
  }

  function handleOnKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter" || !value) {
      return;
    }
    setTags([...tags, { value, id: Date.now() }]);
  }

  function handleDelete(event: React.MouseEvent<HTMLSpanElement>) {
    console.log(event);
    const idString = (event.target as HTMLSpanElement).dataset.id;

    if (!idString) {
      return;
    }

    const id = parseInt(idString);

    setTags(tags.filter((tag) => tag.id !== id));
  }

  return (
    <div className={styles["main-container"]}>
      <h2>Chips Input</h2>
      <input
        type="text"
        placeholder="Type a chip and press tag"
        className={styles.input}
        value={value}
        onChange={handleOnChange}
        onKeyDown={handleOnKeyDown}
      />
      <ul className={styles["chips-list"]}>
        {tags.map((tag) => (
          <li key={tag.id} className={styles.chip}>
            {tag.value}{" "}
            <span onClick={handleDelete} data-id={tag.id}>
              X
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ChipsInput;
