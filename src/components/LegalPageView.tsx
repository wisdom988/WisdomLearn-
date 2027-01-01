import React from 'react';
import {ArrowLeft, ExternalLink, FileText, MessageCircle, ShieldCheck} from 'lucide-react';

interface LegalViewProps {
  onBack: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

const LAST_UPDATED = new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

interface PolicySection {
  title: string;
  body: React.ReactNode;
}

const LegalShell: React.FC<{
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  sections: PolicySection[];
  onBack: () => void;
  footerSwitch?: React.ReactNode;
}> = ({title, subtitle, icon, sections, onBack, footerSwitch}) => (
  <article className="max-w-3xl mx-auto pb-12 space-y-6">
    <div className="flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to About
      </button>
    </div>

    <header className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
        {icon}
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h1>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{subtitle}</p>
      <p className="text-xs font-semibold text-slate-500 pt-1">
        Last updated: {LAST_UPDATED}
      </p>
    </header>

    <div className="space-y-4">
      {sections.map((section, idx) => (
        <section
          key={section.title}
          className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-2"
        >
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            {idx + 1}. {section.title}
          </h2>
          <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-2">
            {section.body}
          </div>
        </section>
      ))}
    </div>

    <section className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-5 sm:p-6 space-y-3">
      <h2 className="text-base font-bold text-emerald-950">Developer Contact</h2>
      <p className="text-sm text-emerald-900 leading-relaxed">
        If you have any questions about WisdomLearn, please contact the developer:
      </p>
      <ul className="text-sm text-emerald-950 space-y-1">
        <li>
          <strong>App name:</strong> WisdomLearn
        </li>
        <li>
          <strong>Developer:</strong> Wisdom Akachukwu Nwite
        </li>
        <li>
          <strong>Facebook:</strong> Wisdom Akachukwu Nwite
        </li>
        <li>
          <strong>WhatsApp:</strong>{' '}
          <a
            href="https://wa.me/2348140529362"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-semibold underline decoration-emerald-500 underline-offset-2 inline-flex items-center gap-1 hover:text-emerald-800"
          >
            08140529362
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </li>
      </ul>
      <div className="pt-1 flex flex-wrap items-center gap-3">
        <a
          href="https://wa.me/2348140529362"
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Chat on WhatsApp
        </a>
        {footerSwitch}
      </div>
    </section>
  </article>
);

export const PrivacyPolicyView: React.FC<LegalViewProps> = ({onBack, onOpenTerms}) => {
  const sections: PolicySection[] = [
    {
      title: 'Who We Are',
      body: (
        <p>
          This Privacy Policy explains how <strong>WisdomLearn</strong>, developed by{' '}
          <strong>Wisdom Akachukwu Nwite</strong>, handles information when you use the app. You can
          reach the developer on WhatsApp (<strong>08140529362</strong>) or Facebook (
          <strong>Wisdom Akachukwu Nwite</strong>).
        </p>
      ),
    },
    {
      title: 'No Account & No Personal Data Collected',
      body: (
        <p>
          No account, login, or sign-up is required to use WisdomLearn. We do <strong>not</strong>{' '}
          ask for or collect your name, email address, password, phone number, location, contacts,
          or photos.
        </p>
      ),
    },
    {
      title: 'Data Stored Only on Your Device',
      body: (
        <p>
          Your learning progress, completed lessons, quiz scores, study streak,
          earned badges, and app settings are stored <strong>only on your own device</strong> using local storage.
          The developer cannot see or access this data. Tapping{' '}
          <strong>Reset saved progress</strong> on the About page, clearing app data, or
          uninstalling the app deletes it from your device.
        </p>
      ),
    },
    {
      title: 'Offline Chapters & Quizzes',
      body: (
        <p>
          All lesson chapters, textbook notes, worked examples, and practice quizzes are built into
          WisdomLearn and work <strong>offline</strong> without an internet connection.
        </p>
      ),
    },
    {
      title: 'Ask AI Tutor Feature',
      body: (
        <>
          <p>
            <strong>Ask AI Tutor requires an internet connection</strong> — it does not work
            offline. When you use Ask AI Tutor,{' '}
            <strong>only the question or text you type or speak</strong> for that specific request
            may be sent over the internet to <strong>Google Gemini</strong> to generate an answer.
          </p>
          <p className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-amber-950 font-medium">
            Important: Do not type personal or sensitive information (such as your full name, home
            address, phone number, passwords, or school ID) into Ask AI Tutor.
          </p>
        </>
      ),
    },
    {
      title: 'Microphone Permission',
      body: (
        <p>
          Your device microphone is accessed <strong>only</strong> if you tap a voice or dictation
          feature inside the app, and <strong>only while you are actively using it</strong>. Audio
          is not recorded or stored in the background.
        </p>
      ),
    },
    {
      title: 'Read Aloud (Text-to-Speech)',
      body: (
        <p>
          The <strong>Read Aloud</strong> button uses your device&apos;s built-in text-to-speech
          engine. It works offline on your device and does not send chapter text or voice data to our
          servers.
        </p>
      ),
    },
    {
      title: 'No Ads, No Tracking & No Selling Data',
      body: (
        <p>
          WisdomLearn shows <strong>no advertisements</strong>, does <strong>not</strong> track you
          for advertising, and does <strong>not</strong> sell, rent, or trade any personal data.
        </p>
      ),
    },
    {
      title: 'Children & Student Safety',
      body: (
        <p>
          WisdomLearn is designed for secondary school students (<strong>JSS1–SS3</strong>). We do
          not knowingly collect personal information from children. Parents, guardians, and teachers
          should supervise students when using online features such as Ask AI Tutor.
        </p>
      ),
    },
    {
      title: 'External Links',
      body: (
        <p>
          Buttons that open <strong>WhatsApp</strong> or <strong>Facebook</strong> leave WisdomLearn
          and open those external apps or websites. Their own privacy policies and terms apply once
          you leave WisdomLearn.
        </p>
      ),
    },
    {
      title: 'Changes to This Privacy Policy',
      body: (
        <p>
          This Privacy Policy may be updated from time to time as WisdomLearn improves. The latest
          date is always shown at the top of this page. Continuing to use WisdomLearn after an
          update means you accept the revised Privacy Policy.
        </p>
      ),
    },
  ];

  return (
    <LegalShell
      title="Privacy Policy"
      subtitle="Clear, plain-English details on how WisdomLearn protects your privacy and keeps your study progress on your own device."
      icon={<ShieldCheck className="w-6 h-6" />}
      sections={sections}
      onBack={onBack}
      footerSwitch={
        onOpenTerms && (
          <button
            type="button"
            onClick={onOpenTerms}
            className="min-h-[44px] px-4 rounded-xl border border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Read Terms of Use
          </button>
        )
      }
    />
  );
};

export const TermsOfUseView: React.FC<LegalViewProps> = ({onBack, onOpenPrivacy}) => {
  const sections: PolicySection[] = [
    {
      title: 'Educational Use Only',
      body: (
        <p>
          WisdomLearn is provided strictly for personal <strong>educational and study use</strong>{' '}
          to support Nigerian secondary school students (JSS1–SS3), teachers, and exam candidates.
        </p>
      ),
    },
    {
      title: 'Accuracy of Study Content',
      body: (
        <p>
          While great care is taken in preparing chapters, worked examples, formulas, and quizzes,
          educational content may occasionally contain typing or factual errors. WisdomLearn does{' '}
          <strong>not</strong> replace your classroom teacher, approved textbooks, or official
          exam syllabi (such as BECE, WAEC, NECO, or JAMB).
        </p>
      ),
    },
    {
      title: 'AI Tutor Answers',
      body: (
        <p>
          Responses from <strong>Ask AI Tutor</strong> are generated automatically using Google
          Gemini and may sometimes be incorrect, incomplete, or outdated. Always verify important
          answers against your teacher or recommended textbook, and do not submit personal or
          sensitive information.
        </p>
      ),
    },
    {
      title: 'Acceptable Use',
      body: (
        <p>
          You agree to use WisdomLearn honestly and respectfully. You must <strong>not</strong>{' '}
          misuse the app, attempt to break or reverse-engineer it, copy or redistribute it as your
          own product, or use it for any unlawful or harmful activity.
        </p>
      ),
    },
    {
      title: 'Limitation of Liability',
      body: (
        <p>
          WisdomLearn is provided &ldquo;as is&rdquo; as a study aid. The developer (
          <strong>Wisdom Akachukwu Nwite</strong>) is not responsible or liable for any exam
          results, grades, or decisions made based on content or AI answers from this app.
        </p>
      ),
    },
    {
      title: 'Intellectual Property',
      body: (
        <p>
          The WisdomLearn name, logo, app design, compiled lesson content, quizzes, and software
          belong to the developer, <strong>Wisdom Akachukwu Nwite</strong>. You may study from and
          share links to the app for learning, but you may not reproduce or resell the app or its
          content without permission.
        </p>
      ),
    },
    {
      title: 'Updates to These Terms',
      body: (
        <p>
          These Terms of Use may be updated when new features are added. Continuing to use
          WisdomLearn after changes are posted means you agree to the updated Terms.
        </p>
      ),
    },
  ];

  return (
    <LegalShell
      title="Terms of Use"
      subtitle="Simple rules and guidelines for using WisdomLearn responsibly for studying and exam preparation."
      icon={<FileText className="w-6 h-6" />}
      sections={sections}
      onBack={onBack}
      footerSwitch={
        onOpenPrivacy && (
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="min-h-[44px] px-4 rounded-xl border border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            Read Privacy Policy
          </button>
        )
      }
    />
  );
};
