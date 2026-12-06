import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DEFAULT_NATIVE_API_BASE_URL = 'https://ais-pre-cpe472qidxsbwzwgxkygmj-328685340986.asia-southeast1.run.app';

export function isNativeCapacitorApp(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (window as any).Capacitor;
  if (cap && typeof cap.isNativePlatform === 'function') {
    return Boolean(cap.isNativePlatform());
  }
  return (
    window.location.protocol === 'capacitor:' ||
    window.location.protocol === 'ionic:' ||
    (window.location.hostname === 'localhost' && !window.location.port)
  );
}

export function getApiBaseUrl(): string {
  const configured = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
  if (configured) {
    return configured;
  }
  if (isNativeCapacitorApp()) {
    return DEFAULT_NATIVE_API_BASE_URL;
  }
  return '';
}

export function getApiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const baseUrl = getApiBaseUrl();
  return baseUrl ? `${baseUrl}${normalizedPath}` : normalizedPath;
}

export async function safeFetchJSON(url: string, options: RequestInit, maxRetries = 2): Promise<any> {
  let lastError: Error | null = null;
  const resolvedUrl = getApiUrl(url);

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      let response: Response;
      try {
        response = await fetch(resolvedUrl, options);
      } catch (netErr: any) {
        if (attempt < maxRetries) {
          await new Promise(res => setTimeout(res, 600 * (attempt + 1)));
          continue;
        }
        throw new Error(`Network error connecting to AI Core: ${netErr.message || "Server unreachable"}`);
      }

      const text = await response.text();
      let data: any = {};

      if (text) {
        const trimmed = text.trim();
        // Check for HTML response which happens during server reboots or reverse proxy fallback
        if (trimmed.startsWith('<')) {
          if (attempt < maxRetries) {
            // Server might still be compiling or restarting; wait briefly and retry
            await new Promise(res => setTimeout(res, 800 * (attempt + 1)));
            continue;
          }
          if (!response.ok) {
            throw new Error(`Server returned status ${response.status}. Please try again.`);
          }
          throw new Error(`The service is currently starting up. Please try again in a few seconds.`);
        }

        try {
          data = JSON.parse(text);
        } catch (e) {
          if (attempt < maxRetries) {
            await new Promise(res => setTimeout(res, 600 * (attempt + 1)));
            continue;
          }
          if (!response.ok) {
            throw new Error(`Server error (${response.status})`);
          }
          throw new Error("Received an invalid response from the AI model. Please try again.");
        }
      }

      if (!response.ok) {
        throw new Error(data.error || `Server request failed with status ${response.status}`);
      }
      return data;
    } catch (err: any) {
      lastError = err;
      if (attempt < maxRetries && (
        err.message?.includes('Network error') || 
        err.message?.includes('starting up') ||
        err.message?.includes('Server unreachable')
      )) {
        await new Promise(res => setTimeout(res, 800 * (attempt + 1)));
        continue;
      }
      throw err;
    }
  }

  throw lastError || new Error("Failed to communicate with AI server");
}

export async function summarizeContent(
  content: string,
  style: string = 'general',
  length: string = 'medium',
  customPrompt?: string,
  targetLanguage?: string
): Promise<string> {
  const data = await safeFetchJSON('/api/summarize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, style, length, customPrompt, targetLanguage }),
  });
  return data.summary || '';
}

export async function generateQuiz(
  material: string,
  quizType: string = 'multiple-choice',
  difficulty: string = 'Scholar',
  count: number = 5,
  targetLanguage?: string
): Promise<any> {
  return await safeFetchJSON('/api/quiz/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ material, quizType, difficulty, count, targetLanguage }),
  });
}
