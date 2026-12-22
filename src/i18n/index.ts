import { Language } from '../types';
import { dictionary } from './dictionary';

export { dictionary };

export type Dictionary = typeof dictionary.en;

export const useDictionary = (language: Language) => {
  const dict = dictionary[language];
  return (key: string) => {
    const keys = key.split('.');
    let obj: Record<string, unknown> | undefined = dict as Record<string, unknown>;
    for (const k of keys) {
      if (obj === undefined || obj === null) break;
      obj = obj[k] as Record<string, unknown> | undefined;
    }
    return typeof obj === 'string' ? obj : key;
  };
};

// Simple key-path translation helper (for non-hook usage)
export const getTranslation = (language: Language, key: string): string => {
  const keys = key.split('.');
  let obj: Record<string, unknown> | undefined = dictionary[language] as Record<string, unknown>;
  for (const k of keys) {
    if (obj === undefined || obj === null) break;
    obj = obj[k] as Record<string, unknown> | undefined;
  }
  return typeof obj === 'string' ? obj : key;
};