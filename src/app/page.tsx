//# Página principal (server wrapper)

import { Header } from "@/components/Header";
import { SimulatorApp } from "@/components/SimulatorApp";

export default function HomePage() {
  return (
    <>
      <Header />
      <SimulatorApp />
    </>
  );
}