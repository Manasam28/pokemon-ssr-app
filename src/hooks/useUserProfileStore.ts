import { useSyncExternalStore, useMemo } from 'react';
import type { UserProfile } from '@/types/pokemon';

const getSnapshotStr = () => {
  if (typeof window === 'undefined') return '{}';
  return (
    localStorage.getItem('userProfile') ||
    JSON.stringify({ name: 'Ash', avatarUrl: '', favourite: 'pikachu' })
  );
};

const subscribe = (callback: () => void) => {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
};

const updateStore = (data: UserProfile) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('userProfile', JSON.stringify(data));
  window.dispatchEvent(new StorageEvent('storage', { key: 'userProfile' }));
};

const parseSnapshot = (snapshotStr: string): UserProfile => {
  try {
    const data = JSON.parse(snapshotStr) as Partial<UserProfile>;
    return {
      name: data.name ?? 'Ash',
      avatarUrl: data.avatarUrl ?? '',
      favourite: data.favourite ?? 'pikachu',
    };
  } catch {
    return { name: 'Ash', avatarUrl: '', favourite: 'pikachu' };
  }
};

export const useUserProfileStore = (): [UserProfile, (profile: UserProfile) => void] => {
  const snapshotStr = useSyncExternalStore(subscribe, getSnapshotStr, () => '{}');

  const profile = useMemo(() => parseSnapshot(snapshotStr), [snapshotStr]);

  const setProfile = (next: UserProfile) => {
    updateStore(next);
  };

  return [profile, setProfile];
};
