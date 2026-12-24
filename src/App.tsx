import {useCallback, useEffect, useState} from 'react';
import {BookA, Bot, CircleHelp, Home, Info, Search, Share2} from 'lucide-react';
import {AboutView} from './components/AboutView';
import {DictionaryView} from './components/DictionaryView';
import {HomeView} from './components/HomeView';
import {LessonView} from './components/LessonView';
import {QuizView} from './components/QuizView';
import {SearchView} from './components/SearchView';
import {ShareSheet} from './components/ShareSheet';
import {TopicsView} from './components/TopicsView';
import {TutorView} from './components/TutorView';
import {getTopicById} from './data/curriculum';
import {getClassMeta, getSubjectMeta} from './data/subjects';
import {useOnlineStatus} from './hooks/usePWAInstall';
import type {AppRoute, ClassLevel, LessonTopic, ProgressState, SubjectId} from './types';
import {
  DEFAULT_APP_SHARE,
  triggerNativeShare,
  type SharePayload,
} from './utils/share';
import {loadProgress, makeQuizKey, saveProgress} from './utils/storage';

const NAV_ITEMS = [
  {id: 'home' as const, label: 'Home', mobileLabel: 'Home', icon: Home},
  {id: 'quiz' as const, label: 'Quiz', mobileLabel: 'Quiz', icon: CircleHelp},
  {id: 'tutor' as const, label: 'AI Tutor', mobileLabel: 'Tutor', icon: Bot},
  {id: 'search' as const, label: 'Search', mobileLabel: 'Search', icon: Search},
  {id: 'dictionary' as const, label: 'Dictionary', mobileLabel: 'Dict', icon: BookA},
  {id: 'about' as const, label: 'About', mobileLabel: 'About', icon: Info},
];

export default function App() {
  const [route, setRoute] = useState<AppRoute>({name: 'home'});
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [sharePayload, setSharePayload] = useState<SharePayload | null>(null);
  const [tutorPrefill, setTutorPrefill] = useState<string | undefined>(undefined);
  const isOnline = useOnlineStatus();

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  const handleSelectClass = useCallback((cls: ClassLevel) => {
    setProgress((prev) => ({...prev, selectedClass: cls}));
  }, []);

  const handleOpenTopic = useCallback((topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      recentTopics: [topicId, ...prev.recentTopics.filter((id) => id !== topicId)].slice(0, 6),
    }));
    navigate({name: 'lesson', topicId});
  }, [navigate]);

  const handleToggleComplete = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(topicId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== topicId)
          : [...prev.completedLessons, topicId],
      };
    });
  }, []);

  const handleRecordScore = useCallback(
    (cls: ClassLevel, subject: SubjectId, score: number, total: number) => {
      const key = makeQuizKey(cls, subject);
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      setProgress((prev) => {
        const existing = prev.quizRecords[key];
        const isBetter = !existing || percentage >= existing.percentage;
        return {
          ...prev,
          quizRecords: {
            ...prev.quizRecords,
            [key]: {
              bestScore: isBetter ? score : existing.bestScore,
              total: isBetter ? total : existing.total,
              percentage: isBetter ? percentage : existing.percentage,
              attempts: (existing?.attempts ?? 0) + 1,
              lastTaken: new Date().toISOString(),
            },
          },
        };
      });
    },
    []
  );

  const handleResetProgress = useCallback(() => {
    setProgress({
      selectedClass: progress.selectedClass,
      completedLessons: [],
      quizRecords: {},
      recentTopics: [],
    });
  }, [progress.selectedClass]);

  const openShare = useCallback(async (payload: SharePayload) => {
    const result = await triggerNativeShare(payload);
    if (result === 'fallback') {
      setSharePayload(payload);
    }
  }, []);

  const handleShareApp = useCallback(() => {
    void openShare({
      ...DEFAULT_APP_SHARE,
      url: window.location.origin,
    });
  }, [openShare]);

  const handleShareTopic = useCallback(
    (topic: LessonTopic) => {
      const sMeta = getSubjectMeta(topic.subject);
      void openShare({
        title: `${topic.title} — WisdomLearn`,
        text: `Check out this ${topic.classLevel} ${sMeta.name} lesson on WisdomLearn: "${topic.title}". Study notes, formulas, worked examples & offline quizzes!`,
        url: window.location.origin,
      });
    },
    [openShare]
  );

  const handleShareScore = useCallback(
    (cls: ClassLevel, subject: SubjectId, score: number, total: number) => {
      const cMeta = getClassMeta(cls);
      const sMeta = getSubjectMeta(subject);
      const pct = Math.round((score / total) * 100);
      void openShare({
        title: `My WisdomLearn Quiz Score`,
        text: `I just scored ${score}/${total} (${pct}%) on the ${cMeta.label} ${sMeta.name} quiz on WisdomLearn! Try beating my score.`,
        url: window.location.origin,
      });
    },
    [openShare]
  );

  const handleOpenTutor = useCallback(
    (prefill?: string) => {
      setTutorPrefill(prefill);
      navigate({name: 'tutor'});
    },
    [navigate]
  );

  const activeNavId =
    route.name === 'topics' || route.name === 'lesson' ? 'home' : route.name;

  const activeClass: ClassLevel = progress.selectedClass ?? 'SS1';
  const activeTopic = route.name === 'lesson' ? getTopicById(route.topicId) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-slate-900">
      {/* Top Bar (3-zone contract on desktop, compact 52px on mobile) */}
      <header className="sticky top-0 z-30 h-13 md:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 pt-safe">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            onClick={() => navigate({name: 'home'})}
            className="text-xl font-extrabold tracking-tight text-emerald-800 whitespace-nowrap shrink-0 hover:text-emerald-900 transition-colors"
            style={{fontFamily: 'var(--font-display)'}}
          >
            WisdomLearn
          </button>

          {/* Zone 2: Desktop single-line nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() =>
                    navigate(
                      item.id === 'quiz'
                        ? {name: 'quiz', classLevel: activeClass}
                        : {name: item.id}
                    )
                  }
                  className={`py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-emerald-800 border-emerald-700'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action (Share App) */}
          <button
            onClick={handleShareApp}
            className="min-h-[40px] px-3.5 md:px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <Share2 className="w-4 h-4" />
            <span>Share App</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-24 md:pb-10">
        {route.name === 'home' && (
          <HomeView
            selectedClass={progress.selectedClass}
            progress={progress}
            isOnline={isOnline}
            onSelectClass={handleSelectClass}
            onOpenSubject={(cls, subject) => navigate({name: 'topics', classLevel: cls, subject})}
            onOpenTopic={handleOpenTopic}
            onOpenQuiz={(cls, subject) =>
              navigate({name: 'quiz', classLevel: cls ?? activeClass, subject})
            }
            onOpenTutor={handleOpenTutor}
          />
        )}

        {route.name === 'topics' && (
          <TopicsView
            classLevel={route.classLevel}
            subject={route.subject}
            progress={progress}
            onBack={() => navigate({name: 'home'})}
            onChangeClass={(cls) => {
              handleSelectClass(cls);
              navigate({name: 'topics', classLevel: cls, subject: route.subject});
            }}
            onOpenTopic={handleOpenTopic}
            onStartQuiz={(cls, subject) => navigate({name: 'quiz', classLevel: cls, subject})}
          />
        )}

        {route.name === 'lesson' && activeTopic && (
          <LessonView
            topic={activeTopic}
            isCompleted={progress.completedLessons.includes(activeTopic.id)}
            onBack={() =>
              navigate({
                name: 'topics',
                classLevel: activeTopic.classLevel,
                subject: activeTopic.subject,
              })
            }
            onToggleComplete={handleToggleComplete}
            onOpenTopic={handleOpenTopic}
            onStartQuiz={(cls, subject) => navigate({name: 'quiz', classLevel: cls, subject})}
            onAskTutor={handleOpenTutor}
            onShareTopic={handleShareTopic}
          />
        )}

        {route.name === 'lesson' && !activeTopic && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="font-bold text-slate-900">Lesson not found</p>
            <button
              onClick={() => navigate({name: 'home'})}
              className="mt-4 min-h-[44px] px-5 rounded-xl bg-emerald-700 text-white font-semibold text-sm"
            >
              Return Home
            </button>
          </div>
        )}

        {route.name === 'quiz' && (
          <QuizView
            initialClass={route.classLevel ?? activeClass}
            initialSubject={route.subject}
            progress={progress}
            onRecordScore={handleRecordScore}
            onShareScore={handleShareScore}
          />
        )}

        {route.name === 'tutor' && (
          <TutorView
            defaultClass={activeClass}
            prefillQuestion={tutorPrefill}
            isOnline={isOnline}
            onClearPrefill={() => setTutorPrefill(undefined)}
          />
        )}

        {route.name === 'search' && (
          <SearchView
            completedLessons={progress.completedLessons}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {route.name === 'dictionary' && (
          <DictionaryView isOnline={isOnline} />
        )}

        {route.name === 'about' && (
          <AboutView
            progress={progress}
            onShareApp={handleShareApp}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Subtle Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white py-5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-xs text-slate-500">
          <span>WisdomLearn · Developed by Wisdom Akachukwu Nwite</span>
          <div className="flex items-center gap-5">
            <a
              href="https://wa.me/2348140529362"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-800 transition-colors"
            >
              WhatsApp: 08140529362
            </a>
            <button onClick={() => navigate({name: 'about'})} className="hover:text-emerald-800 transition-colors">
              About Me
            </button>
            <button onClick={handleShareApp} className="hover:text-emerald-800 transition-colors">
              Share App
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-6 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNavId === item.id;
          return (
            <button
              key={item.id}
              aria-label={item.label}
              onClick={() =>
                navigate(
                  item.id === 'quiz' ? {name: 'quiz', classLevel: activeClass} : {name: item.id}
                )
              }
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors px-0.5 ${
                isActive ? 'text-emerald-800' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] leading-none truncate max-w-full ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Fallback Share Sheet for Desktop / Non-Web-Share Browsers */}
      <ShareSheet payload={sharePayload} onClose={() => setSharePayload(null)} />
    </div>
  );
}
