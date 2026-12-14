"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useHost() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.host,
    () => null,
  );
}

export function Host() {
  const host = useHost();
  return <>{host ?? "site"}</>;
}
