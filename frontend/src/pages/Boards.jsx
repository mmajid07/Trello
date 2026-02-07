import { useDispatch, useSelector } from "react-redux";
import {
  fetchBoards,
  createBoard,
  deleteBoard,
} from "../features/boards/boardSlice";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Boards() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items: boards, loading, error } = useSelector((s) => s.boards);
  const userId = useSelector((s) => s.auth.user?.id);

  useEffect(() => {
    dispatch(fetchBoards());
  }, [dispatch]);

  const handleCreate = () => {
    const name = prompt("Enter board name");
    if (name) dispatch(createBoard(name));
  };

  if (loading) return <p>Loading boards...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Boards</h2>

      <button onClick={handleCreate}>➕ Create Board</button>

      <div style={{ marginTop: 20 }}>
        {boards.length === 0 && <p>No boards yet</p>}

        {boards.map((board) => {
          const isOwner = board.ownerId === userId;

          return (
            <div
              key={board._id}
              style={{
                border: "1px solid #ccc",
                padding: 12,
                marginBottom: 10,
                borderRadius: 6,
              }}
            >
              <h3>{board.name}</h3>

              <p>
                Role: <b>{isOwner ? "Owner" : "Member"}</b>
              </p>

              <p>Created: {new Date(board.createdAt).toLocaleDateString()}</p>

              <button onClick={() => navigate(`/boards/${board._id}`)}>
                Open
              </button>

              {isOwner && (
                <button
                  style={{ marginLeft: 10, color: "red" }}
                  onClick={() => dispatch(deleteBoard(board._id))}
                >
                  Delete
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
