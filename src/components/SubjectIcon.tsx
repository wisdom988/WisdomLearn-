import React from 'react';
import {Atom, BookOpen, Calculator, FlaskConical, Leaf, Microscope} from 'lucide-react';
import type {SubjectId} from '../types';

interface SubjectIconProps {
  subject: SubjectId;
  className?: string;
}

export const SubjectIcon: React.FC<SubjectIconProps> = ({subject, className = 'w-6 h-6'}) => {
  switch (subject) {
    case 'mathematics':
      return <Calculator className={className} />;
    case 'english':
      return <BookOpen className={className} />;
    case 'biology':
      return <Leaf className={className} />;
    case 'chemistry':
      return <FlaskConical className={className} />;
    case 'physics':
      return <Atom className={className} />;
    case 'basic-science':
      return <Microscope className={className} />;
  }
};
