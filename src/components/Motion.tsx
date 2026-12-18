"use client";

import { useEffect } from "react";
import { initMotion } from "@/lib/motion";

/** Único punto con JavaScript de la página: header, galaxia y parallax. */
export function Motion() {
  useEffect(() => initMotion(), []);
  return null;
}
