import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const pad = (num: number) => String(num)?.padStart(2, "0");

  return `${pad(hours)}hr ${pad(minutes)}min ${pad(secs)}sec`;
}

export const capitalizeFirstLetter = (str : any) => {
  return str
    ?.split(" ")
    .map((word : any) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
