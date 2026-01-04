function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "700px" }}>
      <h1>Execution Tracker</h1>

      <Today />
      <History />
      <Stats />
      <Excuses />
    </div>
  );
}


import { useState } from "react";

function Today() {
  const [task, setTask] = useState("");
  const [minutes, setMinutes] = useState("");
  const [status, setStatus] = useState(null);
  const [excuse, setExcuse] = useState("");

async function submitEntry() {
  const { error } = await supabase
    .from("daily_entries")
    .insert([
      {
        date: new Date().toISOString().slice(0, 10),
        task,
        minutes,
        status,
        excuse: status === "failed" ? excuse : null
      }
    ]);

  if (error) {
    console.error("Submission failed:", error.message);
  } else {
    console.log("Entry saved.");
  }
}


  return (
    <section>
      <h2>Today</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="One task. Be specific."
      />

      <input
        type="number"
        value={minutes}
        onChange={(e) => setMinutes(e.target.value)}
        placeholder="Minutes worked"
      />

      <div>
        <button onClick={() => setStatus("done")}>Mark Done</button>
        <button onClick={() => setStatus("failed")}>Mark Failed</button>
      </div>

      {status === "failed" && (
        <textarea
          value={excuse}
          onChange={(e) => setExcuse(e.target.value)}
          placeholder="What did you avoid?"
        />
      )}

      <button onClick={submitEntry}>Submit</button>
    </section>
  );
}

function History() {
  return (
    <section>
      <h2>History</h2>

      <ul>
        <li>2026-01-01 — DONE</li>
        <li>2026-01-02 — MISSED</li>
        <li>2026-01-03 — DONE</li>
      </ul>
    </section>
  );
}
function Stats() {
  return (
    <section>
      <h2>Stats</h2>

      <p>Total days logged: 3</p>
      <p>Days completed: 2</p>
      <p>Reality score: 66%</p>
      <p>Current streak: 1</p>
    </section>
  );
}
function Excuses() {
  return (
    <section>
      <h2>Excuses</h2>

      <ul>
        <li>"Too tired after scrolling"</li>
        <li>"Felt overwhelmed so avoided starting"</li>
      </ul>
    </section>
  );
}
export default App;