"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function WorkoutPage() {
  const { clientId, workoutId } = useParams();
  return (
    <div>
      <h1>WorkoutPage</h1>
      <span>clientId: {clientId}</span>
      <br />
      <span>workoutId: {workoutId}</span>
      <br />
      <Link href={`/br/workout`}>GoToWorkout</Link>
    </div>
  );
}
