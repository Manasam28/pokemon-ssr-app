'use client';

import { useSyncExternalStore } from 'react';
import type { Pokemon } from '@/types/pokemon';

let team: Pokemon[] = [];

const listeners = new Set<() => void>();

const save = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('team', JSON.stringify(team));
  }
};

const init = () => {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('team');
      team = saved ? JSON.parse(saved) : [];
    } catch {
      team = [];
    }
  }
};

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

const emit = () => listeners.forEach((cb) => cb());

export const addPokemonToTeam = (pokemon: Pokemon) => {
  team = [...team, pokemon];
  save();
  emit();
};

export const removePokemonFromTeam = (name: string) => {
  team = team.filter((p) => p.name !== name);
  save();
  emit();
};

const getSnapshot = () => JSON.stringify(team);

const getServerSnapshot = () => '[]';

export const useTeamStore = () => {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  try {
    return JSON.parse(snapshot) as Pokemon[];
  } catch {
    return [];
  }
};

init();
