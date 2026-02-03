import React, { useState } from "react";
import WorkoutForm from "./workoutForm";
import BurnSummary from "./burnSummary";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState("");

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCaloriesPerMinute("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Workout Tracker</h1>

      <WorkoutForm
        exercise={exercise}
        setExercise={setExercise}
        duration={duration}
        setDuration={setDuration}
        caloriesPerMinute={caloriesPerMinute}
        setCaloriesPerMinute={setCaloriesPerMinute}
        clearLog={clearLog}
      />

      <BurnSummary
        duration={duration}
        caloriesPerMinute={caloriesPerMinute}
      />
    </div>
  );
}

export default App;
