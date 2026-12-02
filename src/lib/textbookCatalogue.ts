export interface Textbook {
  id: string;
  classLevel: string; // e.g., "Class 1", "Class 10", "Class 12"
  subject: string; // e.g., "Mathematics", "Science", "Environmental Studies", "Physics"
  title: string;
  language: 'English' | 'Hindi' | 'Tamil' | 'Sanskrit';
  edition: string; // e.g., "2024 NEP Edition", "Standard Curriculum 2023-24"
  officialUrl: string;
  sourceType: 'official_curriculum' | 'verified_partner';
  lastVerified: string; // ISO date or formatted date
  status: 'active' | 'updated' | 'unverified';
  chapterCount: number;
  coverColor?: string;
  chapters: TextbookChapter[];
}

export interface ChapterYouTubeVideo {
  id: string;
  title: string;
  url: string;
  embedUrl: string;
  addedAt: string;
  topic?: string;
}

export interface TextbookChapter {
  id: string;
  bookId: string;
  chapterNumber: number;
  chapterTitle: string;
  officialUrl?: string;
  sourceType: 'official_curriculum' | 'verified_partner';
  lastVerified: string;
  status: 'active' | 'updated' | 'unverified';
  overview?: string;
  youtubeVideos?: ChapterYouTubeVideo[];
  keyConcepts?: string[];
  definitions?: { term: string; definition: string }[];
  formulae?: { name: string; formula: string; explanation?: string }[];
  examples?: { question: string; solution: string }[];
  practiceQuestions?: string[];
  mcqs?: { question: string; options: string[]; answer: number; explanation: string }[];
  trueFalse?: { statement: string; isTrue: boolean; explanation: string }[];
  fillInBlanks?: { text: string; answer: string; hint?: string }[];
  flashcards?: { front: string; back: string; topic?: string }[];
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export interface EducationalVideo {
  id: string;
  title: string;
  classLevel: string;
  subject: string;
  bookTitle?: string;
  chapterNumber?: number;
  chapterTitle?: string;
  language: 'English' | 'Hindi' | 'Tamil' | 'Sanskrit';
  topic: string;
  thumbnailUrl: string;
  officialUrl: string;
  embedUrl?: string;
  duration: string;
  sourceBadge: 'PM eVIDYA' | 'Digital Library' | 'CIET Channel';
  lastVerified: string;
}

// Backwards-compatible type aliases
export type NcertBook = Textbook;
export type NcertChapter = TextbookChapter;
export type NcertVideo = EducationalVideo;

import { class6Textbooks, class6EducationalVideos } from './class6CurriculumData';
import { class7Textbooks, class7EducationalVideos } from './class7CurriculumData';
import { class8Textbooks, class8EducationalVideos } from './class8CurriculumData';

// Master Digital Textbook Repository Database (Classes 1 - 12)
export const initialTextbooks: Textbook[] = [
  ...class6Textbooks,
  ...class7Textbooks,
  ...class8Textbooks
];

// Backwards-compatible alias
export const initialNcertBooks = initialTextbooks;

// Official Educational Video Catalogue
export const initialVideos: EducationalVideo[] = [
  ...class6EducationalVideos,
  ...class7EducationalVideos,
  ...class8EducationalVideos
];

// Backwards-compatible alias
export const initialNcertVideos = initialVideos;

import { db, auth } from './firebase';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';

// Data service helpers with LocalStorage override and Firestore Cloud Sync
export function getStoredBooks(): Textbook[] {
  try {
    // Clear old localStorage key with ncert branding if present
    const oldSaved = localStorage.getItem('kalvigo_ncert_books');
    if (oldSaved) {
      localStorage.removeItem('kalvigo_ncert_books');
    }

    const saved = localStorage.getItem('kalvigo_textbooks');
    if (saved) {
      const parsed = JSON.parse(saved) as Textbook[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Merge missing default Class 6 textbooks or update official curriculum books
        const merged: Textbook[] = [];
        const defBookMap = new Map(initialTextbooks.map(b => [b.id, b]));

        for (const book of parsed) {
          const defBook = defBookMap.get(book.id);
          if (defBook && defBook.sourceType === 'official_curriculum') {
            // If default textbook has updated chapters or more chapters, merge them
            merged.push({
              ...book,
              ...defBook,
              // Keep any custom user-added chapters if any, while ensuring official chapters are up-to-date
              chapters: defBook.chapters
            });
            defBookMap.delete(book.id);
          } else {
            merged.push(book);
            if (defBook) defBookMap.delete(book.id);
          }
        }

        // Add any remaining default books
        for (const remaining of defBookMap.values()) {
          merged.push(remaining);
        }

        return merged;
      }
    }
  } catch (e) {
    console.error('Error loading custom books:', e);
  }
  return initialTextbooks;
}

export async function syncFolderToCloud(book: Textbook): Promise<void> {
  if (!db) return;
  try {
    const userId = auth.currentUser?.uid || 'guest';
    const folderRef = doc(db, 'textbook_folders', book.id);
    await setDoc(folderRef, {
      title: book.title,
      subject: book.subject,
      classLevel: book.classLevel,
      language: book.language || 'English',
      coverColor: book.coverColor || 'from-amber-500 to-orange-600',
      chapters: JSON.stringify(book.chapters || []),
      userId: userId,
      createdAt: new Date(),
      updatedAt: new Date()
    }, { merge: true });
  } catch (err) {
    console.warn("Cloud sync warning for folder:", err);
  }
}

export async function deleteFolderFromCloud(folderId: string): Promise<void> {
  if (!db) return;
  try {
    const folderRef = doc(db, 'textbook_folders', folderId);
    await deleteDoc(folderRef);
  } catch (err) {
    console.warn("Cloud delete warning for folder:", err);
  }
}

export function saveBooks(books: Textbook[]): void {
  localStorage.setItem('kalvigo_textbooks', JSON.stringify(books));
  // Sync to Cloud Firestore asynchronously
  books.forEach(b => syncFolderToCloud(b));
}

export function getStoredVideos(): EducationalVideo[] {
  try {
    const oldSaved = localStorage.getItem('kalvigo_ncert_videos');
    if (oldSaved) {
      localStorage.removeItem('kalvigo_ncert_videos');
    }

    const saved = localStorage.getItem('kalvigo_videos');
    if (saved) {
      const parsed = JSON.parse(saved) as EducationalVideo[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        let modified = false;
        const cleaned = parsed.map(v => {
          let cleanTitle = v.title.replace(/NCERT/gi, '').trim();
          if (cleanTitle !== v.title) modified = true;

          let cleanBadge = v.sourceBadge as string;
          if (cleanBadge.includes('NCERT')) {
            cleanBadge = 'Digital Library';
            modified = true;
          }

          return {
            ...v,
            title: cleanTitle,
            sourceBadge: cleanBadge as 'PM eVIDYA' | 'Digital Library' | 'CIET Channel'
          };
        });

        // Merge any newly introduced default videos that are missing
        const existingIds = new Set(cleaned.map(v => v.id));
        for (const defVid of initialVideos) {
          if (!existingIds.has(defVid.id)) {
            cleaned.push(defVid);
            modified = true;
          }
        }

        if (modified) {
          localStorage.setItem('kalvigo_videos', JSON.stringify(cleaned));
        }
        return cleaned;
      }
    }
  } catch (e) {
    console.error('Error loading custom videos:', e);
  }
  return initialVideos;
}

export function saveVideos(videos: EducationalVideo[]): void {
  localStorage.setItem('kalvigo_videos', JSON.stringify(videos));
}

export function resetCatalogueToDefault(): void {
  localStorage.removeItem('kalvigo_ncert_books');
  localStorage.removeItem('kalvigo_ncert_videos');
  localStorage.setItem('kalvigo_textbooks', JSON.stringify(initialTextbooks));
  localStorage.setItem('kalvigo_videos', JSON.stringify(initialVideos));
}

// Global search function for natural language search queries
export function searchCatalogue(query: string, classFilter: string = 'All', languageFilter: string = 'All') {
  const books = getStoredBooks();
  const videos = getStoredVideos();
  const q = query.toLowerCase().trim();

  let targetClass = classFilter;
  if (targetClass === 'All' && q) {
    const classMatch = q.match(/class\s*(\d+)/i) || q.match(/(\d+)(?:st|nd|rd|th)/i);
    if (classMatch && classMatch[1]) {
      targetClass = `Class ${classMatch[1]}`;
    }
  }

  const filteredBooks = books.filter(b => {
    if (targetClass !== 'All' && b.classLevel !== targetClass) return false;
    if (languageFilter !== 'All' && b.language !== languageFilter) return false;
    if (!q) return true;
    return b.title.toLowerCase().includes(q) ||
      b.subject.toLowerCase().includes(q) ||
      b.chapters.some(ch => ch.chapterTitle.toLowerCase().includes(q) || (ch.overview && ch.overview.toLowerCase().includes(q)));
  });

  const filteredVideos = videos.filter(v => {
    if (targetClass !== 'All' && v.classLevel !== targetClass) return false;
    if (languageFilter !== 'All' && v.language !== languageFilter) return false;
    if (!q) return true;
    return v.title.toLowerCase().includes(q) ||
      v.subject.toLowerCase().includes(q) ||
      v.topic.toLowerCase().includes(q) ||
      (v.chapterTitle && v.chapterTitle.toLowerCase().includes(q));
  });

  return { books: filteredBooks, videos: filteredVideos };
}
