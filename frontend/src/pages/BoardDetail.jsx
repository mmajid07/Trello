import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchListsByBoard, createList } from "../store/listSlice";
import { createCard } from "../store/cardSlice";

export default function BoardDetail() {
  const { boardId } = useParams();
  const dispatch = useDispatch();
  const { lists } = useSelector((state) => state.lists);

  useEffect(() => {
    dispatch(fetchListsByBoard(boardId));
  }, [boardId, dispatch]);

  const handleAddList = () => {
    const title = prompt("List title");
    if (title) dispatch(createList({ boardId, title }));
  };

  const handleAddCard = (listId) => {
    const title = prompt("Card title");
    if (title) dispatch(createCard({ listId, title }));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Board Details</h2>
      <button onClick={handleAddList}>+ Add List</button>

      <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
        {lists.map((list) => (
          <div
            key={list._id}
            style={{ border: "1px solid #ccc", padding: 10, width: 250 }}
          >
            <h4>{list.title}</h4>
            <button onClick={() => handleAddCard(list._id)}>+ Add Card</button>

            {list.cards?.map((card) => (
              <div
                key={card._id}
                style={{ marginTop: 8, padding: 6, background: "#f5f5f5" }}
              >
                {card.title}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
