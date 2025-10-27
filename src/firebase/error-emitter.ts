'use client';

import { FirestorePermissionError } from '@/firebase/errors';
import { EventEmitter } from 'events';

// Define the structure for our typed events.
interface TypedEvents {
  'permission-error': (error: FirestorePermissionError) => void;
}

// Extend EventEmitter and type it.
class TypedEventEmitter<T extends Record<string, (...args: any[]) => void>> {
  private emitter = new EventEmitter();

  on<K extends keyof T>(event: K, listener: T[K]): void {
    this.emitter.on(event as string, listener);
  }

  off<K extends keyof T>(event: K, listener: T[K]): void {
    this.emitter.off(event as string, listener);
  }

  emit<K extends keyof T>(event: K, ...args: Parameters<T[K]>): void {
    this.emitter.emit(event as string, ...args);
  }
}

// Export a singleton instance of our typed emitter.
export const errorEmitter = new TypedEventEmitter<TypedEvents>();
