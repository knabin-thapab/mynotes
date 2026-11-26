import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { SemesterPage } from '@/pages/SemesterPage';
import { SubjectPage } from '@/pages/SubjectPage';
import { ChapterPage } from '@/pages/ChapterPage';
import { TopicPage } from '@/pages/TopicPage';
import { BookmarksPage } from '@/pages/BookmarksPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/sem/:semId" element={<SemesterPage />} />
      <Route path="/sem/:semId/:subjectId" element={<SubjectPage />} />
      <Route path="/sem/:semId/:subjectId/ch/:chId" element={<ChapterPage />} />
      <Route path="/sem/:semId/:subjectId/ch/:chId/topic/:topicId" element={<TopicPage />} />
      <Route path="/bookmarks" element={<BookmarksPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
