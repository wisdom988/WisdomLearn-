import {useCallback, useEffect, useState} from 'react';
import {Bot, CircleHelp, Home, Info, Search, Share2} from 'lucide-react';
import {AboutView} from './components/AboutView';
import {BiographiesListView} from './components/BiographiesListView';
import {BiographyDetailView} from './components/BiographyDetailView';
import {ExtraLessonView} from './components/ExtraLessonView';
import {ExtraQuizView} from './components/ExtraQuizView';
import {ExtraTopicsView} from './components/ExtraTopicsView';
import {HomeView} from './components/HomeView';
import {PrivacyPolicyView, TermsOfUseView} from './components/LegalPageView';
import {LessonView} from './components/LessonView';
import {LevelSubjectsView} from './components/LevelSubjectsView';
import {MyProgressView} from './components/MyProgressView';
import {QuizView} from './components/QuizView';
import {SearchView} from './components/SearchView';
import {ShareSheet} from './components/ShareSheet';
import {TopicsView} from './components/TopicsView';
import {TutorView} from './components/TutorView';
import {
  getBiographyById,
  loadReadBiographies,
  saveReadBiographies,
} from './data/biographies';
import {getTopicById} from './data/curriculum';
import {getExtraTopicById} from './data/extraLevels';
import {getLevelMeta} from './data/levels';
import {getClassMeta, getSubjectMeta} from './data/subjects';
import {useOnlineStatus} from './hooks/usePWAInstall';
import type {
  AppRoute,
  ClassLevel,
  LearningLevelId,
  LessonTopic,
  ProgressState,
  SubjectId,
} from './types';
import {
  DEFAULT_APP_SHARE,
  triggerNativeShare,
  type SharePayload,
} from './utils/share';
import {
  advanceStudyStreak,
  loadProgress,
  makeExtraQuizKey,
  makeQuizKey,
  saveProgress,
} from './utils/storage';
import {clearTutorChat} from './utils/tutorStorage';

const NAV_ITEMS = [
  {id: 'home' as const, label: 'Home', mobileLabel: 'Home', icon: Home},
  {id: 'quiz' as const, label: 'Quiz', mobileLabel: 'Quiz', icon: CircleHelp},
  {id: 'tutor' as const, label: 'AI Tutor', mobileLabel: 'Tutor', icon: Bot},
  {id: 'search' as const, label: 'Search', mobileLabel: 'Search', icon: Search},
  {id: 'about' as const, label: 'About', mobileLabel: 'About', icon: Info},
];

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' && window.location.hash === '#tutor'
      ? {name: 'tutor'}
      : {name: 'home'}
  );
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [readBiographies, setReadBiographies] = useState<string[]>(() =>
    loadReadBiographies()
  );
  const [sharePayload, setSharePayload] = useState<SharePayload | null>(null);
  const [tutorPrefill, setTutorPrefill] = useState<string | undefined>(undefined);
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && !window.sessionStorage.getItem('wisdomlearn_splash_seen');
    } catch {
      return false;
    }
  });
  const isOnline = useOnlineStatus();

  useEffect(() => {
    if (!showSplash) return;
    const dismiss = () => {
      setShowSplash(false);
      try {
        window.sessionStorage.setItem('wisdomlearn_splash_seen', '1');
      } catch {
        // Ignore sessionStorage errors
      }
    };
    const timer = window.setTimeout(dismiss, 1350);
    return () => window.clearTimeout(timer);
  }, [showSplash]);

  const handleDismissSplash = useCallback(() => {
    setShowSplash(false);
    try {
      window.sessionStorage.setItem('wisdomlearn_splash_seen', '1');
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveReadBiographies(readBiographies);
  }, [readBiographies]);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    try {
      if (next.name === 'tutor') {
        window.history.replaceState(null, '', '#tutor');
      } else if (window.location.hash === '#tutor') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // Ignore history API errors
    }
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  const handleSelectClass = useCallback((cls: ClassLevel) => {
    setProgress((prev) => ({...prev, selectedClass: cls}));
  }, []);

  const handleOpenTopic = useCallback((topicId: string, fromLevel?: LearningLevelId) => {
    setProgress((prev) => ({
      ...prev,
      recentTopics: [topicId, ...prev.recentTopics.filter((id) => id !== topicId)].slice(0, 6),
    }));
    navigate({name: 'lesson', topicId, fromLevel});
  }, [navigate]);

  const handleOpenExtraTopic = useCallback((topicId: string, fromLevel?: LearningLevelId) => {
    setProgress((prev) => ({
      ...prev,
      recentTopics: [topicId, ...prev.recentTopics.filter((id) => id !== topicId)].slice(0, 6),
    }));
    navigate({name: 'extra-lesson', topicId, fromLevel});
  }, [navigate]);

  const handleToggleComplete = useCallback((topicId: string, _customTitle?: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(topicId);
      if (exists) {
        return {
          ...prev,
          completedLessons: prev.completedLessons.filter((id) => id !== topicId),
        };
      }
      const streak = advanceStudyStreak(prev.lastStudyDate, prev.dailyStreak);
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, topicId],
        lastStudyDate: streak.lastStudyDate,
        dailyStreak: streak.dailyStreak,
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
        const streak = advanceStudyStreak(prev.lastStudyDate, prev.dailyStreak);
        return {
          ...prev,
          lastStudyDate: streak.lastStudyDate,
          dailyStreak: streak.dailyStreak,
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

  const handleRecordExtraScore = useCallback(
    (levelId: LearningLevelId, subjectId: string, _label: string, score: number, total: number) => {
      const key = makeExtraQuizKey(levelId, subjectId);
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      setProgress((prev) => {
        const existing = prev.quizRecords[key];
        const isBetter = !existing || percentage >= existing.percentage;
        const streak = advanceStudyStreak(prev.lastStudyDate, prev.dailyStreak);
        return {
          ...prev,
          lastStudyDate: streak.lastStudyDate,
          dailyStreak: streak.dailyStreak,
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

  const handleToggleReadBiography = useCallback((bioId: string) => {
    setReadBiographies((prev) => {
      const alreadyRead = prev.includes(bioId);
      if (!alreadyRead) {
        setProgress((p) => {
          const streak = advanceStudyStreak(p.lastStudyDate, p.dailyStreak);
          return {
            ...p,
            lastStudyDate: streak.lastStudyDate,
            dailyStreak: streak.dailyStreak,
          };
        });
      }
      return alreadyRead ? prev.filter((id) => id !== bioId) : [...prev, bioId];
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress({
      selectedClass: progress.selectedClass,
      completedLessons: [],
      quizRecords: {},
      recentTopics: [],
      lastStudyDate: null,
      dailyStreak: 0,
    });
    setReadBiographies([]);
    clearTutorChat();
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
    route.name === 'level' ||
    route.name === 'topics' ||
    route.name === 'lesson' ||
    route.name === 'extra-topics' ||
    route.name === 'extra-lesson' ||
    route.name === 'extra-quiz' ||
    route.name === 'biographies' ||
    route.name === 'biography'
      ? 'home'
      : route.name === 'privacy' || route.name === 'terms' || route.name === 'progress'
        ? 'about'
        : route.name;

  const activeClass: ClassLevel = progress.selectedClass ?? 'SS1';
  const activeTopic = route.name === 'lesson' ? getTopicById(route.topicId) : undefined;
  const activeExtraTopic =
    route.name === 'extra-lesson' ? getExtraTopicById(route.topicId) : undefined;
  const activeBiography =
    route.name === 'biography' ? getBiographyById(route.bioId) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-slate-900">
      {/* Top Bar (3-zone contract on desktop, compact 52px on mobile) */}
      <header className="sticky top-0 z-30 h-13 md:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 pt-safe">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: App icon + single-line brand wordmark */}
          <button
            onClick={() => navigate({name: 'home'})}
            className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-emerald-800 whitespace-nowrap shrink-0 hover:text-emerald-900 transition-colors"
            style={{fontFamily: 'var(--font-display)'}}
          >
            <img
              src="/assets/aistudio/WisdomLearn_app_icon_512px_ed7ae686.png"
              alt="WisdomLearn official app icon"
              className="w-9 h-9 rounded-lg object-contain bg-[#0025D5] shrink-0 shadow-xs"
            />
            <span>WisdomLearn</span>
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

          {/* Zone 3: Share App button only */}
          <div className="flex items-center shrink-0">
            <button
              onClick={handleShareApp}
              aria-label="Share App"
              className="min-h-[40px] px-3 md:px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Share App</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-24 md:pb-10">
        {route.name === 'home' && (
          <HomeView
            progress={progress}
            isOnline={isOnline}
            onOpenLevel={(levelId) => navigate({name: 'level', levelId})}
            onOpenTopic={(topicId) => handleOpenTopic(topicId)}
            onOpenExtraTopic={handleOpenExtraTopic}
            onOpenQuiz={() => navigate({name: 'quiz', classLevel: activeClass})}
            onOpenTutor={handleOpenTutor}
            onOpenBiographies={() => navigate({name: 'biographies'})}
          />
        )}

        {route.name === 'biographies' && (
          <BiographiesListView
            readBiographies={readBiographies}
            onBack={() => navigate({name: 'home'})}
            onOpenBiography={(bioId) => navigate({name: 'biography', bioId})}
          />
        )}

        {route.name === 'biography' && activeBiography && (
          <BiographyDetailView
            bio={activeBiography}
            isRead={readBiographies.includes(activeBiography.id)}
            onBack={() => navigate({name: 'biographies'})}
            onToggleRead={handleToggleReadBiography}
            onAskTutor={handleOpenTutor}
            onShare={({title, text}) => {
              void openShare({
                title,
                text,
                url: window.location.origin,
              });
            }}
          />
        )}

        {route.name === 'biography' && !activeBiography && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="font-bold text-slate-900">Biography not found</p>
            <button
              onClick={() => navigate({name: 'biographies'})}
              className="mt-4 min-h-[44px] px-5 rounded-xl bg-teal-700 text-white font-semibold text-sm"
            >
              Back to Daily Biography
            </button>
          </div>
        )}

        {route.name === 'level' && (
          <LevelSubjectsView
            levelId={route.levelId}
            progress={progress}
            onBack={() => navigate({name: 'home'})}
            onSelectClass={handleSelectClass}
            onOpenCoreSubject={(cls, subject, fromLevel) =>
              navigate({name: 'topics', classLevel: cls, subject, fromLevel})
            }
            onOpenCoreQuiz={(cls) => navigate({name: 'quiz', classLevel: cls})}
            onOpenExtraSubject={(levelId, subjectId) =>
              navigate({name: 'extra-topics', levelId, subjectId})
            }
            onOpenExtraQuiz={(levelId, subjectId) =>
              navigate({name: 'extra-quiz', levelId, subjectId})
            }
          />
        )}

        {route.name === 'extra-topics' && (
          <ExtraTopicsView
            levelId={route.levelId}
            subjectId={route.subjectId}
            progress={progress}
            onBack={() => navigate({name: 'level', levelId: route.levelId})}
            onOpenTopic={(topicId) => handleOpenExtraTopic(topicId, route.levelId)}
            onStartQuiz={(levelId, subjectId) =>
              navigate({name: 'extra-quiz', levelId, subjectId})
            }
          />
        )}

        {route.name === 'extra-lesson' && activeExtraTopic && (() => {
          const effectiveLevelId = route.fromLevel ?? activeExtraTopic.levelId;
          return (
            <ExtraLessonView
              topic={activeExtraTopic}
              displayLevelId={effectiveLevelId}
              isCompleted={progress.completedLessons.includes(activeExtraTopic.id)}
              onBack={() =>
                navigate({
                  name: 'extra-topics',
                  levelId: effectiveLevelId,
                  subjectId: activeExtraTopic.subjectId,
                })
              }
              onToggleComplete={(topicId, title) => handleToggleComplete(topicId, title)}
              onOpenTopic={(topicId) => handleOpenExtraTopic(topicId, effectiveLevelId)}
              onStartQuiz={(levelId, subjectId) =>
                navigate({name: 'extra-quiz', levelId, subjectId})
              }
            onAskTutor={handleOpenTutor}
            onShareTopic={(title, levelTitle, subjectName) => {
              void openShare({
                title: `${title} — WisdomLearn`,
                text: `Study "${title}" (${levelTitle} · ${subjectName}) on WisdomLearn — notes and quizzes work offline!`,
                url: window.location.origin,
              });
            }}
            />
          );
        })()}

        {route.name === 'extra-quiz' && (
          <ExtraQuizView
            levelId={route.levelId}
            subjectId={route.subjectId}
            progress={progress}
            onBack={() =>
              navigate({
                name: 'extra-topics',
                levelId: route.levelId,
                subjectId: route.subjectId,
              })
            }
            onRecordScore={handleRecordExtraScore}
            onShareScore={(title, score, total) => {
              const pct = Math.round((score / total) * 100);
              void openShare({
                title: 'My WisdomLearn Quiz Score',
                text: `I just scored ${score}/${total} (${pct}%) on ${title} on WisdomLearn!`,
                url: window.location.origin,
              });
            }}
          />
        )}

        {route.name === 'topics' && (
          <TopicsView
            classLevel={route.classLevel}
            subject={route.subject}
            progress={progress}
            onBack={() =>
              route.fromLevel
                ? navigate({name: 'level', levelId: route.fromLevel})
                : navigate({name: 'home'})
            }
            backLabel={
              route.fromLevel
                ? `Back to ${getLevelMeta(route.fromLevel).title}`
                : 'Back to all levels'
            }
            onChangeClass={(cls) => {
              handleSelectClass(cls);
              navigate({
                name: 'topics',
                classLevel: cls,
                subject: route.subject,
                fromLevel: route.fromLevel,
              });
            }}
            onOpenTopic={(topicId) => handleOpenTopic(topicId, route.fromLevel)}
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
                fromLevel: route.fromLevel,
              })
            }
            onToggleComplete={(topicId) => handleToggleComplete(topicId)}
            onOpenTopic={(topicId) => handleOpenTopic(topicId, route.fromLevel)}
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
            onOpenTopic={(topicId) => handleOpenTopic(topicId)}
            onOpenExtraTopic={handleOpenExtraTopic}
          />
        )}

        {route.name === 'progress' && (
          <MyProgressView
            progress={progress}
            readBiographiesCount={readBiographies.length}
            onNavigateQuiz={() => navigate({name: 'quiz', classLevel: activeClass})}
            onNavigateBiographies={() => navigate({name: 'biographies'})}
          />
        )}

        {route.name === 'about' && (
          <AboutView
            progress={progress}
            readBiographiesCount={readBiographies.length}
            onOpenProgress={() => navigate({name: 'progress'})}
            onShareApp={handleShareApp}
            onResetProgress={handleResetProgress}
            onOpenPrivacy={() => navigate({name: 'privacy'})}
            onOpenTerms={() => navigate({name: 'terms'})}
          />
        )}

        {route.name === 'privacy' && (
          <PrivacyPolicyView
            onBack={() => navigate({name: 'about'})}
            onOpenTerms={() => navigate({name: 'terms'})}
          />
        )}

        {route.name === 'terms' && (
          <TermsOfUseView
            onBack={() => navigate({name: 'about'})}
            onOpenPrivacy={() => navigate({name: 'privacy'})}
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
            <button onClick={() => navigate({name: 'progress'})} className="hover:text-emerald-800 transition-colors">
              My Progress
            </button>
            <button onClick={() => navigate({name: 'biographies'})} className="hover:text-emerald-800 transition-colors">
              Daily Biography
            </button>
            <button onClick={() => navigate({name: 'privacy'})} className="hover:text-emerald-800 transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => navigate({name: 'terms'})} className="hover:text-emerald-800 transition-colors">
              Terms of Use
            </button>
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
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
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

      {/* Brief Welcome / Splash Overlay on Initial Session Launch */}
      {showSplash && (
        <div
          role="dialog"
          aria-label="Welcome to WisdomLearn"
          onClick={handleDismissSplash}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0025D5] text-white p-6 cursor-pointer"
        >
          <div className="flex flex-col items-center text-center space-y-5 max-w-xs">
            <img
              src="/assets/aistudio/WisdomLearn_app_icon_512px_ed7ae686.png"
              alt="WisdomLearn — Learn, Practice, Excel"
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl object-contain shadow-2xl"
            />
            <div className="space-y-1">
              <p className="text-xl font-extrabold tracking-tight">WisdomLearn</p>
              <p className="text-xs sm:text-sm text-blue-100">
                Learn · Practice · Excel — Your Learning Partner
              </p>
            </div>
            <button
              type="button"
              onClick={handleDismissSplash}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors"
            >
              Start Learning
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
