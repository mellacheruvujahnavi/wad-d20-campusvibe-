// CampusVibe · supplied in Week 10. You don't need to change this file.
// Shows: ‹ Prev   1/2   Next ›
// Use it:  <Pager page={page} totalPages={totalPages} onChange={setPage} />
export default function Pager(props) {
  const page = props.page;
  const totalPages = props.totalPages;

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="d-flex justify-content-center align-items-center gap-3 my-3">
      <button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => props.onChange(page - 1)}>
        ‹ Prev
      </button>
      <span>{page}/{totalPages}</span>
      <button className="btn btn-outline-secondary" disabled={page >= totalPages} onClick={() => props.onChange(page + 1)}>
        Next ›
      </button>
    </div>
  );
}
