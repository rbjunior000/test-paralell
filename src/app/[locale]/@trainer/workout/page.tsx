'use client'

import { useParams } from "next/navigation";

export default function WorkoutPage() {
  const params = useParams();
  return <div>WorkoutPage {JSON.stringify(params)}</div>;
}