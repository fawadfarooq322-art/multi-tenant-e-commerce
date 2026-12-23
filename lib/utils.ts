import { type ClassValue, clsx } from 'class-variance-authority';

export function cn(inputs: ClassValue[]) {
  return clsx(inputs);
}

export type { ClassValue };