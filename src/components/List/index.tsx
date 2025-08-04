import usePagenatedFetch from "../../hooks/usePaginatedFetch";
import useTexts, { Text } from "../../store/useTexts";

const List = () => {

  const { texts, getTexts } = useTexts();

  const { handleSetTopNode, handleSetBottomNode } = usePagenatedFetch<Text>(getTexts);

  return (
    <ul>
      {texts.map((text, index) => (
        <li key={text.id}>
          <p ref={index === 1 ? handleSetTopNode : index === texts.length - 2 ? handleSetBottomNode : null}>
            {text.content}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default List;
