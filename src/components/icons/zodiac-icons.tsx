'use client';

import React from 'react';

type ZodiacSignName =
  | 'Áries' | 'Touro' | 'Gêmeos' | 'Câncer' | 'Leão' | 'Virgem'
  | 'Libra' | 'Escorpião' | 'Sagitário' | 'Capricórnio' | 'Aquário' | 'Peixes';

interface ZodiacIconProps extends React.SVGProps<SVGSVGElement> {
  sign: ZodiacSignName;
}

const AriesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M25,75 V25 L75,25 V75 M50,50 V0 M25,25 C0,25 0,75 25,75 M75,25 C100,25 100,75 75,75" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const TaurusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M50,75 A25,25 0 1,1 50,25 A25,25 0 1,1 50,75 M50,25 A25,25 0 0,0 25,50 M50,25 A25,25 0 0,1 75,50" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const GeminiIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M25,10 H75 M25,90 H75 M40,10 V90 M60,10 V90" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const CancerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M25,40 A15,15 0 1,0 40,25 M75,60 A15,15 0 1,1 60,75" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const LeoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M25,50 A25,25 0 1,1 50,25 V75 L75,60" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const VirgoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M20,25 V75 M40,25 V75 M60,25 V75 L80,50 V75 C80,90 70,90 70,75" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const LibraIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M10,75 H90 M25,50 H75 M40,50 A10,10 0 0,0 50,40 A10,10 0 0,0 60,50" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const ScorpioIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M20,25 V75 M40,25 V75 M60,25 V50 L80,75 M80,75 L90,65" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const SagittariusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M20,80 L80,20 M50,50 L85,15 M40,85 H15" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const CapricornIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M25,50 V25 L50,10 L75,25 V50 C75,75 50,75 50,90" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const AquariusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M20,40 L40,60 L60,40 L80,60 M20,65 L40,85 L60,65 L80,85" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const PiscesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" {...props}><path d="M25,10 C10,50 25,90 25,90 M75,10 C90,50 75,90 75,90 M10,50 H90" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const ZodiacIcons: { [key in ZodiacSignName]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  'Áries': AriesIcon,
  'Touro': TaurusIcon,
  'Gêmeos': GeminiIcon,
  'Câncer': CancerIcon,
  'Leão': LeoIcon,
  'Virgem': VirgoIcon,
  'Libra': LibraIcon,
  'Escorpião': ScorpioIcon,
  'Sagitário': SagittariusIcon,
  'Capricórnio': CapricornIcon,
  'Aquário': AquariusIcon,
  'Peixes': PiscesIcon,
};

export const ZodiacIcon: React.FC<ZodiacIconProps> = ({ sign, ...props }) => {
  const IconComponent = ZodiacIcons[sign];
  return IconComponent ? <IconComponent {...props} /> : null;
};