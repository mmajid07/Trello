import { useDispatch, useSelector } from "react-redux";
import { fetchAudit } from "../features/audit/auditSlice";
import { useEffect } from "react";

export default function AuditLog({ boardId }) {
  const dispatch = useDispatch();
  const logs = useSelector((s) => s.audit.items);

  useEffect(() => {
    dispatch(fetchAudit(boardId));
  }, []);

  return logs.map((l) => <div key={l._id}>{l.action}</div>);
}
