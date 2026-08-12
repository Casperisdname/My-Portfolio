"use client";

import { useState } from "react";
import BootScreen from "./components/BootScreen";
import AppShell from "./components/AppShell";

export default function Home() {
  const [booted, setBooted] = useState(false);

  return booted ? <AppShell /> : <BootScreen onDone={() => setBooted(true)} />;
}
