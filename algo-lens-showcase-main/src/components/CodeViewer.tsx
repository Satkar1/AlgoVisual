import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Code2 } from "lucide-react";

interface CodeViewerProps {
  algorithm: string;
}

const codeExamples: Record<string, string> = {
  "bubble-sort": `function bubbleSort(arr) {
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Compare adjacent elements
      if (arr[j] > arr[j + 1]) {
        // Swap if they are in wrong order
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  
  return arr;
}`,
  "quick-sort": `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    // Partition the array
    const pi = partition(arr, low, high);
    
    // Recursively sort elements
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
  "merge-sort": `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  
  return result.concat(left.slice(i), right.slice(j));
}`,
  "linear-search": `function linearSearch(arr, target) {
  // Check each element sequentially
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // Found at index i
    }
  }
  
  return -1; // Not found
}`,
  "binary-search": `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid; // Found
    }
    
    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return -1; // Not found
}`,
  "jump-search": `function jumpSearch(arr, target) {
  const n = arr.length;
  const jump = Math.floor(Math.sqrt(n));
  let prev = 0;
  
  // Jump through blocks
  while (arr[Math.min(jump, n) - 1] < target) {
    prev = jump;
    jump += Math.floor(Math.sqrt(n));
    if (prev >= n) return -1;
  }
  
  // Linear search in block
  while (arr[prev] < target) {
    prev++;
    if (prev === Math.min(jump, n)) {
      return -1;
    }
  }
  
  if (arr[prev] === target) {
    return prev;
  }
  
  return -1;
}`,
};

export const CodeViewer = ({ algorithm }: CodeViewerProps) => {
  const code = codeExamples[algorithm] || "// Code not available";

  return (
    <Card className="bg-card/50 backdrop-blur border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Code2 className="h-5 w-5" />
          Implementation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <pre className="text-sm">
            <code className="language-javascript text-foreground">{code}</code>
          </pre>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
