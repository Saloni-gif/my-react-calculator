function History({
  history,
  clearHistory,
}) {
  return (
    <div className="history">
      <div className="history-header">
        <h3>History</h3>

        <button
          className="history-clear"
          onClick={clearHistory}
        >
          Clear
        </button>
      </div>

      {history.length === 0 ? (
        <p>No calculations yet</p>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            className="history-item"
          >
            {item}
          </div>
        ))
      )}
    </div>
  );
}

export default History;