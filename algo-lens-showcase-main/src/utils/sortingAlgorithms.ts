type AnimationCallbacks = {
  setComparing: (indices: number[]) => void;
  setSwapping: (indices: number[]) => void;
  setSorted: React.Dispatch<React.SetStateAction<number[]>>;
  setPivot: (index: number | null) => void;
  setArray: (array: number[]) => void;
};

export const bubbleSort = async (
  arr: number[],
  callbacks: AnimationCallbacks,
  speed: number,
  sleep: (ms: number) => Promise<void>
) => {
  const n = arr.length;
  const { setComparing, setSwapping, setSorted, setArray } = callbacks;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      setComparing([j, j + 1]);
      await sleep(speed);

      if (arr[j] > arr[j + 1]) {
        setSwapping([j, j + 1]);
        await sleep(speed);

        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        setArray([...arr]);
        await sleep(speed);

        setSwapping([]);
      }

      setComparing([]);
    }
    setSorted((prev) => [...prev, n - 1 - i]);
  }
  setSorted(Array.from({ length: n }, (_, i) => i));
};

export const quickSort = async (
  arr: number[],
  callbacks: AnimationCallbacks,
  speed: number,
  sleep: (ms: number) => Promise<void>
) => {
  const { setComparing, setSwapping, setSorted, setPivot, setArray } = callbacks;

  const partition = async (low: number, high: number): Promise<number> => {
    const pivot = arr[high];
    setPivot(high);
    await sleep(speed);

    let i = low - 1;

    for (let j = low; j < high; j++) {
      setComparing([j, high]);
      await sleep(speed);

      if (arr[j] < pivot) {
        i++;
        setSwapping([i, j]);
        await sleep(speed);

        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        await sleep(speed);

        setSwapping([]);
      }

      setComparing([]);
    }

    setSwapping([i + 1, high]);
    await sleep(speed);

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    await sleep(speed);

    setSwapping([]);
    setPivot(null);

    return i + 1;
  };

  const quickSortHelper = async (low: number, high: number) => {
    if (low < high) {
      const pi = await partition(low, high);
      setSorted((prev) => [...prev, pi]);
      await quickSortHelper(low, pi - 1);
      await quickSortHelper(pi + 1, high);
    } else if (low === high) {
      setSorted((prev) => [...prev, low]);
    }
  };

  await quickSortHelper(0, arr.length - 1);
  setSorted(Array.from({ length: arr.length }, (_, i) => i));
};

export const mergeSort = async (
  arr: number[],
  callbacks: AnimationCallbacks,
  speed: number,
  sleep: (ms: number) => Promise<void>
) => {
  const { setComparing, setSwapping, setSorted, setArray } = callbacks;

  const merge = async (left: number, mid: number, right: number) => {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0,
      j = 0,
      k = left;

    while (i < leftArr.length && j < rightArr.length) {
      setComparing([left + i, mid + 1 + j]);
      await sleep(speed);

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }

      setSwapping([k]);
      setArray([...arr]);
      await sleep(speed);
      setSwapping([]);
      setComparing([]);

      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      setSwapping([k]);
      setArray([...arr]);
      await sleep(speed);
      setSwapping([]);
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      setSwapping([k]);
      setArray([...arr]);
      await sleep(speed);
      setSwapping([]);
      j++;
      k++;
    }

    for (let idx = left; idx <= right; idx++) {
      setSorted((prev) => [...prev, idx]);
    }
  };

  const mergeSortHelper = async (left: number, right: number) => {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      await mergeSortHelper(left, mid);
      await mergeSortHelper(mid + 1, right);
      await merge(left, mid, right);
    }
  };

  await mergeSortHelper(0, arr.length - 1);
  setSorted(Array.from({ length: arr.length }, (_, i) => i));
};
