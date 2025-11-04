import React from "react";

type AnimationCallbacks = {
  setComparing: (indices: number[]) => void;
  setFound: (index: number | null) => void;
  setArray: (array: number[]) => void;
};

export const linearSearch = async (
  arr: number[],
  target: number,
  callbacks: AnimationCallbacks,
  speed: number,
  sleep: (ms: number) => Promise<void>
): Promise<number> => {
  const { setComparing, setFound } = callbacks;

  for (let i = 0; i < arr.length; i++) {
    setComparing([i]);
    await sleep(speed);

    if (arr[i] === target) {
      setFound(i);
      await sleep(speed * 2);
      return i;
    }

    setComparing([]);
  }

  return -1;
};

export const binarySearch = async (
  arr: number[],
  target: number,
  callbacks: AnimationCallbacks,
  speed: number,
  sleep: (ms: number) => Promise<void>
): Promise<number> => {
  const { setComparing, setFound } = callbacks;
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    setComparing([left, mid, right]);
    await sleep(speed);

    if (arr[mid] === target) {
      setFound(mid);
      await sleep(speed * 2);
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }

    setComparing([]);
    await sleep(speed / 2);
  }

  return -1;
};

export const jumpSearch = async (
  arr: number[],
  target: number,
  callbacks: AnimationCallbacks,
  speed: number,
  sleep: (ms: number) => Promise<void>
): Promise<number> => {
  const { setComparing, setFound } = callbacks;
  const n = arr.length;
  const jump = Math.floor(Math.sqrt(n));
  let prev = 0;

  // Jump through blocks
  while (arr[Math.min(jump, n) - 1] < target) {
    setComparing([prev, Math.min(jump, n) - 1]);
    await sleep(speed);

    prev = jump;
    if (prev >= n) return -1;
    
    setComparing([]);
    await sleep(speed / 2);
  }

  // Linear search in block
  while (arr[prev] < target) {
    setComparing([prev]);
    await sleep(speed);

    prev++;
    if (prev === Math.min(jump, n)) return -1;
  }

  setComparing([prev]);
  await sleep(speed);

  if (arr[prev] === target) {
    setFound(prev);
    await sleep(speed * 2);
    return prev;
  }

  return -1;
};
