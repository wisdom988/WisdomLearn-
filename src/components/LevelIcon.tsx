import React from 'react';
import {
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardCheck,
  Compass,
  Cpu,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Hash,
  Heart,
  Laptop,
  Leaf,
  Palette,
  PawPrint,
  Shapes,
  ShieldCheck,
  Table,
  Target,
  Type,
} from 'lucide-react';
import type {LevelIconKey} from '../data/levels';
import type {ExtraIconName} from '../types';

export const LevelIcon: React.FC<{iconKey: LevelIconKey; className?: string}> = ({
  iconKey,
  className = 'w-6 h-6',
}) => {
  switch (iconKey) {
    case 'compass':
      return <Compass className={className} />;
    case 'graduation-cap':
      return <GraduationCap className={className} />;
    case 'clipboard-check':
      return <ClipboardCheck className={className} />;
    case 'target':
      return <Target className={className} />;
  }
};

export const ExtraSubjectIcon: React.FC<{iconName: ExtraIconName; className?: string}> = ({
  iconName,
  className = 'w-6 h-6',
}) => {
  switch (iconName) {
    case 'alphabet':
      return <Type className={className} />;
    case 'numbers':
      return <Hash className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'paw':
      return <PawPrint className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'shapes':
      return <Shapes className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'atom':
      return <Atom className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'laptop':
      return <Laptop className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'file-text':
      return <FileText className={className} />;
    case 'table':
      return <Table className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
  }
};
