function Statistic({ results }) {
  const scores = results.map((student) => student.score);

  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;

  const min = Math.min(...scores);
  const max = Math.max(...scores);

  return (
    <div style={{ marginTop: "1rem", textAlign: "center" }}>
      <p>Average: {average.toFixed(2)}</p>
      <p>Min: {min}</p>
      <p>Max: {max}</p>
    </div>
  );
}

export default Statistic;
