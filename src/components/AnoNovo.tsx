import React, { useState, useMemo, useEffect } from 'react';
import {
  Sparkles,
  Star,
  Calendar,
  ShieldCheck,
  Phone,
  Users,
  Check,
  X,
  Share2,
  Download,
  Copy,
  Heart,
  Award,
  Hospital,
  AlertCircle,
  CheckCircle2,
  PartyPopper,
  Compass
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { ASSETS } from '../assets/logos';

// --- Custom Bespoke Golden Starburst / Fireworks SVG ---
export const FireworksBurstSVG = ({ className = "w-6 h-6", glow = false }: { className?: string; glow?: boolean }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${glow ? 'drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]' : 'drop-shadow-sm'}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="anoNovoGoldCore" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="45%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="anoNovoRay" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="55%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
    </defs>

    {/* Subtle glow core */}
    <circle cx="60" cy="60" r="24" fill="url(#anoNovoGoldCore)" opacity="0.55" />

    {/* Primary rays */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, idx) => {
      const isMajor = idx % 2 === 0;
      const r1 = isMajor ? 14 : 18;
      const r2 = isMajor ? 52 : 38;
      const rad = (angle * Math.PI) / 180;
      const x1 = 60 + Math.cos(rad) * r1;
      const y1 = 60 + Math.sin(rad) * r1;
      const x2 = 60 + Math.cos(rad) * r2;
      const y2 = 60 + Math.sin(rad) * r2;
      return (
        <g key={angle}>
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={isMajor ? 'url(#anoNovoRay)' : '#e2e8f0'}
            strokeWidth={isMajor ? 2.4 : 1.5}
            strokeLinecap="round"
            opacity={isMajor ? 0.95 : 0.7}
          />
          <circle
            cx={x2}
            cy={y2}
            r={isMajor ? 2.8 : 1.7}
            fill={isMajor ? '#fef08a' : '#ffffff'}
            className="anonovo-shimmer"
            style={{ animationDelay: `${(idx * 0.18).toFixed(2)}s` }}
          />
        </g>
      );
    })}

    {/* Center 4-point star */}
    <path
      d="M60 40 L64 56 L80 60 L64 64 L60 80 L56 64 L40 60 L56 56 Z"
      fill="#fef9c3"
    />
  </svg>
);

// --- Compact New Year Emblem ---
export const AnoNovoEmblem = ({ size = 26, className = "" }: { size?: number; className?: string }) => (
  <div
    style={{ width: size, height: size }}
    className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-amber-700 text-amber-200 shadow-md shadow-amber-900/30 border border-amber-300/45 shrink-0 ${className}`}
  >
    <Sparkles size={Math.round(size * 0.6)} className="text-amber-200 drop-shadow-sm" />
  </div>
);

// --- Subtle Champagne Gold Accent Strip ---
export const AnoNovoAccentStrip = () => {
  const dots = [
    { color: '#fef08a', delay: '0s', size: 5 },
    { color: '#cbd5e1', delay: '0.5s', size: 4 },
    { color: '#f59e0b', delay: '0.9s', size: 6 },
    { color: '#ffffff', delay: '0.3s', size: 4 },
    { color: '#fbbf24', delay: '1.2s', size: 5 },
    { color: '#94a3b8', delay: '0.7s', size: 4 },
    { color: '#fef08a', delay: '0.2s', size: 6 },
    { color: '#f8fafc', delay: '1.0s', size: 4 },
    { color: '#d97706', delay: '0.6s', size: 5 },
    { color: '#e2e8f0', delay: '1.4s', size: 4 },
    { color: '#fbbf24', delay: '0.4s', size: 6 },
    { color: '#fef9c3', delay: '0.8s', size: 4 },
  ];

  return (
    <div
      className="w-full flex items-center justify-around px-4 py-1 bg-slate-950/85 border-b border-amber-400/25 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {dots.map((d, i) => (
        <span
          key={i}
          className="rounded-full anonovo-shimmer"
          style={{
            width: `${d.size}px`,
            height: `${d.size}px`,
            backgroundColor: d.color,
            boxShadow: `0 0 6px ${d.color}`,
            animationDelay: d.delay
          }}
        />
      ))}
    </div>
  );
};

// --- Gentle Ambient Golden Sparkles Overlay ---
export const AnoNovoSparkles = ({ enabled }: { enabled: boolean }) => {
  const particles = useMemo(
    () => [
      { left: '5%', size: 10, duration: '15s', delay: '-2s', opacity: 0.5, drift: '14px', symbol: '✦', color: '#fde68a' },
      { left: '14%', size: 7, duration: '19s', delay: '-6s', opacity: 0.35, drift: '-12px', symbol: '•', color: '#e2e8f0' },
      { left: '24%', size: 12, duration: '17s', delay: '-9s', opacity: 0.45, drift: '16px', symbol: '✧', color: '#fbbf24' },
      { left: '35%', size: 8, duration: '21s', delay: '-3s', opacity: 0.38, drift: '-14px', symbol: '✦', color: '#f8fafc' },
      { left: '46%', size: 9, duration: '16s', delay: '-11s', opacity: 0.42, drift: '12px', symbol: '•', color: '#fcd34d' },
      { left: '58%', size: 11, duration: '18s', delay: '-5s', opacity: 0.45, drift: '-16px', symbol: '✧', color: '#fef08a' },
      { left: '69%', size: 7, duration: '22s', delay: '-8s', opacity: 0.32, drift: '14px', symbol: '•', color: '#cbd5e1' },
      { left: '79%', size: 10, duration: '15s', delay: '-1s', opacity: 0.48, drift: '-12px', symbol: '✦', color: '#f59e0b' },
      { left: '89%', size: 8, duration: '20s', delay: '-10s', opacity: 0.38, drift: '15px', symbol: '✧', color: '#fef9c3' },
      { left: '95%', size: 6, duration: '18s', delay: '-4s', opacity: 0.34, drift: '-10px', symbol: '•', color: '#ffffff' },
    ],
    []
  );

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[120] overflow-hidden select-none" aria-hidden="true">
      {particles.map((p, idx) => (
        <span
          key={idx}
          className="anonovo-particle absolute -top-6"
          style={{
            left: p.left,
            fontSize: `${p.size}px`,
            color: p.color,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
            ['--anonovo-drift' as string]: p.drift
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
};

// --- Live Countdown Helper ---
const getNewYearCountdown = () => {
  const now = new Date();
  const targetYear = 2027;
  const target = new Date(targetYear, 0, 1, 0, 0, 0).getTime();
  const diff = target - now.getTime();

  if (diff <= 0) {
    return {
      isNewYear: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      shortLabel: 'Feliz Ano Novo! Bem-vindo, 2027'
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const shortLabel =
    days > 1
      ? `Faltam ${days} dias e ${String(hours).padStart(2, '0')}h para 2027`
      : days === 1
      ? `Falta 1 dia e ${String(hours).padStart(2, '0')}h para 2027`
      : `Contagem regressiva: ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} para 2027`;

  return { isNewYear: false, days, hours, minutes, seconds, shortLabel };
};

// --- Top Festive Bar ---
export const AnoNovoTopBar = ({
  onOpenModal,
  sparklesEnabled,
  onToggleSparkles
}: {
  onOpenModal: (tab?: string) => void;
  sparklesEnabled: boolean;
  onToggleSparkles: () => void;
}) => {
  const [countdown, setCountdown] = useState(() => getNewYearCountdown());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getNewYearCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sticky top-0 z-[160] shadow-lg">
      <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 text-white border-b border-amber-400/35 px-3 py-2 flex items-center justify-between transition-colors">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="bg-slate-900 p-1 rounded-xl border border-amber-300/50 shadow-inner flex items-center justify-center shrink-0">
              <AnoNovoEmblem size={20} />
            </div>
            <div className="flex items-center gap-2 flex-wrap min-w-0">
              <span className="font-black text-slate-950 uppercase tracking-wider text-[10px] sm:text-xs bg-gradient-to-r from-amber-200 via-amber-400 to-amber-300 px-2.5 py-0.5 rounded-full border border-amber-100/60 shadow-sm shrink-0 flex items-center gap-1 whitespace-nowrap">
                <Star size={11} className="text-slate-950 fill-slate-950" />
                RÉVEILLON 2027
              </span>
              <span className="font-semibold text-amber-50/95 text-xs sm:text-sm truncate tabular-nums">
                {countdown.shortLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSparkles}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold text-xs transition-all border cursor-pointer whitespace-nowrap shrink-0 ${
                sparklesEnabled
                  ? 'bg-amber-400/15 hover:bg-amber-400/25 text-amber-100 border-amber-300/40'
                  : 'bg-white/5 hover:bg-white/15 text-slate-300 border-white/15'
              }`}
              title={sparklesEnabled ? 'Desativar brilho festivo' : 'Ativar brilho festivo'}
              aria-pressed={sparklesEnabled}
            >
              <Sparkles size={12} className={sparklesEnabled ? 'text-amber-300' : 'text-slate-400'} />
              <span className="hidden lg:inline">{sparklesEnabled ? 'Brilhos ligados' : 'Brilhos desligados'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('seguranca')}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-slate-100 rounded-lg font-semibold text-xs transition-all border border-slate-400/30 cursor-pointer whitespace-nowrap shrink-0"
              title="Orientações de segurança para o Réveillon"
            >
              <ShieldCheck size={12} className="text-amber-300" />
              <span>Segurança</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('cartao')}
              className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 rounded-lg font-black text-xs transition-all shadow-md shadow-amber-950/35 active:scale-95 border border-amber-100/70 cursor-pointer whitespace-nowrap shrink-0"
              title="Personalizar e compartilhar cartão de Ano Novo 2027"
            >
              <PartyPopper size={13} className="text-slate-950" />
              <span className="hidden sm:inline">Cartão 2027</span>
              <span className="sm:hidden">Cartão</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('mensagem')}
              className="flex items-center gap-1 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-amber-50 rounded-lg font-bold text-xs transition-all border border-amber-300/30 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Calendar size={13} className="text-amber-300" />
              <span className="hidden md:inline">Mensagem</span>
              <span className="md:hidden">2027</span>
            </button>
          </div>
        </div>
      </div>
      <AnoNovoAccentStrip />
    </div>
  );
};

// --- Featured Dashboard Banner ---
export const AnoNovoBanner = ({
  onOpenModal,
  omeOrigem = '14º BPM'
}: {
  onOpenModal: (tab?: string) => void;
  omeOrigem?: string;
}) => {
  const [countdown, setCountdown] = useState(() => getNewYearCountdown());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getNewYearCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-6 sm:p-8 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white rounded-[2.5rem] border border-amber-400/35 shadow-2xl overflow-hidden relative mb-8 group">
      {/* Subtle champagne glows */}
      <div className="absolute top-0 right-0 p-28 bg-amber-400/12 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 p-24 bg-indigo-400/12 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -right-8 -bottom-12 opacity-20 pointer-events-none group-hover:scale-105 transition-transform duration-500">
        <FireworksBurstSVG className="w-72 h-72" />
      </div>

      {/* Top champagne rule */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-slate-300 via-amber-400 to-slate-300" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-slate-900 via-indigo-950 to-amber-900/70 rounded-2xl flex items-center justify-center border border-amber-300/45 shadow-xl shadow-black/35 shrink-0 p-2 group-hover:scale-105 transition-transform">
            <FireworksBurstSVG className="w-full h-full" glow={true} />
          </div>
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-wide text-amber-200">
              <span>Feliz Ano Novo</span>
              <span aria-hidden="true" className="text-amber-400/60">·</span>
              <span>{omeOrigem} · PMPE</span>
              <span aria-hidden="true" className="text-amber-400/60">·</span>
              <span className="text-slate-200">Ciclo 2027</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight [text-wrap:balance]">
              Que 2027 Seja Um Ano de Saúde, Paz e Proteção para Toda a Tropa
            </h3>

            <p className="text-slate-200/90 text-xs sm:text-sm font-medium leading-relaxed">
              Ao encerrar 2026, renovamos o orgulho pela missão cumprida e desejamos a cada policial militar, servidor e família um ano novo repleto de conquistas, união e retorno seguro ao lar após cada turno.
            </p>

            {/* Compact Countdown Tiles */}
            {!countdown.isNewYear ? (
              <div className="pt-2 flex flex-wrap items-center gap-2 tabular-nums">
                {[
                  { value: countdown.days, label: countdown.days === 1 ? 'Dia' : 'Dias' },
                  { value: countdown.hours, label: 'Horas' },
                  { value: countdown.minutes, label: 'Min' },
                  { value: countdown.seconds, label: 'Seg' }
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="min-w-[58px] px-2.5 py-1.5 rounded-xl bg-white/10 border border-amber-300/30 text-center"
                  >
                    <div className="text-base sm:text-lg font-black text-amber-200 leading-none">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="text-[10px] font-semibold text-slate-300 mt-0.5">
                      {unit.label}
                    </div>
                  </div>
                ))}
                <span className="text-xs font-semibold text-amber-200/90 pl-1">
                  para a virada de 2027
                </span>
              </div>
            ) : (
              <div className="pt-1 text-sm font-black text-amber-200">
                Bem-vindo, 2027! Desejamos um excelente novo ano à família {omeOrigem}.
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full lg:w-auto shrink-0 relative z-10">
          <button
            type="button"
            onClick={() => onOpenModal('cartao')}
            className="px-5 py-3.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-black rounded-xl shadow-lg shadow-amber-950/40 transition-all text-center flex items-center justify-center gap-2 active:scale-95 text-sm border border-amber-100/70 cursor-pointer whitespace-nowrap"
          >
            <PartyPopper size={16} className="text-slate-950" />
            <span>Cartão 2027</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('metas')}
            className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-amber-50 font-bold rounded-xl border border-amber-300/35 transition-all text-center flex items-center justify-center gap-2 active:scale-95 text-sm cursor-pointer whitespace-nowrap"
          >
            <Compass size={16} className="text-amber-300" />
            <span>Metas 2027</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Full New Year Modal ---
const DEFAULT_GOALS = [
  { id: 'saude', text: 'Manter check-up médico em dia e prática regular de atividade física' },
  { id: 'familia', text: 'Reservar mais momentos de qualidade com família e amigos' },
  { id: 'seguranca', text: 'Redobrar o foco na segurança e no cuidado mútuo da guarnição' },
  { id: 'financas', text: 'Organizar o planejamento financeiro e fortalecer uma reserva' },
  { id: 'descanso', text: 'Valorizar o sono, a hidratação e o equilíbrio emocional' },
  { id: 'estudo', text: 'Buscar novos conhecimentos e aperfeiçoamento profissional em 2027' },
];

export const AnoNovoModal = ({
  isOpen,
  onClose,
  initialTab = 'mensagem',
  userName = 'Policial Militar',
  omeOrigem = '14º BPM'
}: {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
  userName?: string;
  omeOrigem?: string;
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [copied, setCopied] = useState<boolean>(false);
  const [customRecipient, setCustomRecipient] = useState<string>('');
  const [customNote, setCustomNote] = useState<string>(
    'Que 2027 traga saúde, paz, proteção em cada turno e grandes realizações para você e toda a sua família. Obrigado pela parceria ao longo de 2026!'
  );
  const [checkedGoals, setCheckedGoals] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('siscopi_metas_2027');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  const toggleGoal = (id: string) => {
    setCheckedGoals((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('siscopi_metas_2027', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const greetingLine = customRecipient.trim()
    ? `Para: ${customRecipient.trim()}`
    : `Para toda a família ${omeOrigem} · PMPE`;

  const handleCopyMessage = () => {
    const text =
      `*FELIZ ANO NOVO 2027 — ${omeOrigem} / PMPE*\n\n` +
      `${greetingLine}\n\n` +
      `${customNote}\n\n` +
      `Nosso reconhecimento especial a todos os policiais militares que permanecerão de prontidão na virada do ano, zelando pela segurança de Pernambuco.\n\n` +
      `— ${userName} (${omeOrigem} · PMPE)`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a5' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Midnight Navy Background
      doc.setFillColor(10, 15, 36);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');

      // Pearl White Inner Frame
      doc.setFillColor(255, 253, 248);
      doc.roundedRect(8, 8, pageWidth - 16, pageHeight - 16, 4, 4, 'F');

      // Top Deep Navy Header Band
      doc.setFillColor(15, 23, 52);
      doc.rect(8, 12, pageWidth - 16, 26, 'F');

      // Champagne Gold Border Rule
      doc.setDrawColor(217, 119, 6);
      doc.setLineWidth(0.75);
      doc.rect(11, 11, pageWidth - 22, pageHeight - 22);

      // Logos
      try {
        if (ASSETS.LOGO_PMPE) {
          doc.addImage(ASSETS.LOGO_PMPE, 'PNG', 16, 15, 20, 20);
        }
        if (ASSETS.LOGO_14BPM) {
          doc.addImage(ASSETS.LOGO_14BPM, 'PNG', pageWidth - 36, 15, 20, 20);
        }
      } catch (err) {
        console.warn('Logos no PDF de Ano Novo:', err);
      }

      doc.setTextColor(254, 240, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(17);
      doc.text('FELIZ ANO NOVO 2027', pageWidth / 2, 24, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(241, 245, 249);
      doc.text(`${omeOrigem} · Polícia Militar de Pernambuco`, pageWidth / 2, 32, { align: 'center' });

      doc.setTextColor(180, 83, 9);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(greetingLine, pageWidth / 2, 54, { align: 'center' });

      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      const wrapped = doc.splitTextToSize(customNote, pageWidth - 54);
      doc.text(wrapped, pageWidth / 2, 66, { align: 'center' });

      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(
        'Gratidão pela dedicação em 2026 e votos de um 2027 de saúde, paz e proteção em todas as missões.',
        pageWidth / 2,
        102,
        { align: 'center' }
      );

      doc.setDrawColor(217, 119, 6);
      doc.setLineWidth(0.4);
      doc.line(pageWidth / 2 - 40, 116, pageWidth / 2 + 40, 116);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(userName, pageWidth / 2, 123, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(`SisCOpI · ${omeOrigem} · Réveillon 2027`, pageWidth / 2, 129, { align: 'center' });

      doc.save('Cartao_Ano_Novo_2027_PMPE.pdf');
    } catch (error) {
      console.error('Erro ao gerar cartão de Ano Novo em PDF:', error);
    }
  };

  if (!isOpen) return null;

  const tabs = [
    { id: 'mensagem', label: 'Mensagem 2027', icon: <Heart size={13} /> },
    { id: 'cartao', label: 'Cartão Digital', icon: <PartyPopper size={13} /> },
    { id: 'metas', label: 'Metas 2027', icon: <Compass size={13} /> },
    { id: 'seguranca', label: 'Segurança', icon: <ShieldCheck size={13} /> },
    { id: 'apoio', label: 'Apoio & Contatos', icon: <Phone size={13} /> },
  ];

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-amber-300/50 dark:border-amber-600/40 rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 transition-colors">

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 text-white p-5 sm:p-6 relative border-b border-amber-400/35 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-900 to-amber-900/70 rounded-2xl flex items-center justify-center border border-amber-300/45 shadow-lg p-1.5 shrink-0">
                <FireworksBurstSVG className="w-full h-full" glow={true} />
              </div>
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold text-amber-200/95">
                  <span>Réveillon</span>
                  <span aria-hidden="true" className="text-amber-400/60">·</span>
                  <span>{omeOrigem} · PMPE</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Feliz Ano Novo 2027
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="p-2 sm:px-3 sm:py-2 bg-white/10 hover:bg-white/20 text-amber-50 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all border border-amber-300/30 cursor-pointer whitespace-nowrap"
                title="Copiar mensagem de Ano Novo para WhatsApp"
              >
                {copied ? <Check size={16} className="text-emerald-300" /> : <Share2 size={16} />}
                <span className="hidden sm:inline">{copied ? 'Copiado!' : 'Compartilhar'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPDF}
                className="p-2 sm:px-3 sm:py-2 bg-gradient-to-r from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer whitespace-nowrap"
                title="Baixar cartão de Ano Novo em PDF"
              >
                <Download size={16} />
                <span className="hidden sm:inline">Baixar PDF</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 text-amber-100 hover:text-white rounded-xl transition-all cursor-pointer ml-1"
                title="Fechar"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-4 pb-1 no-scrollbar text-xs">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-amber-300 to-amber-500 text-slate-950 shadow-md border border-amber-100/60'
                    : 'bg-white/10 hover:bg-white/15 text-slate-100 border border-transparent'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-slate-700 dark:text-slate-200">

          {/* TAB 1: MENSAGEM */}
          {activeTab === 'mensagem' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="p-6 bg-gradient-to-br from-slate-50 via-amber-50/70 to-indigo-50/60 dark:from-slate-800/80 dark:via-slate-800 dark:to-indigo-950/50 rounded-3xl border border-amber-200 dark:border-amber-700/40 flex flex-col md:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-slate-950 to-indigo-950 rounded-3xl flex items-center justify-center p-2.5 shrink-0 shadow-lg border border-amber-300/45">
                  <FireworksBurstSVG className="w-full h-full" glow={true} />
                </div>
                <div className="space-y-2 text-center md:text-left flex-1">
                  <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                    Mensagem de Ano Novo · {omeOrigem}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight [text-wrap:balance]">
                    Um Novo Ciclo de Força, União e Novas Conquistas
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Encerramos 2026 com orgulho pelo dever cumprido e recebemos <strong>2027</strong> com esperança renovada. Que cada policial militar e servidor do <strong>{omeOrigem}</strong> tenha um ano de saúde plena, proteção em cada patrulhamento e muitos motivos para celebrar ao lado de quem ama.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center tabular-nums">
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="text-2xl font-black text-slate-900 dark:text-amber-300">365</div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Novos Dias</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Oportunidades para crescer, servir e cuidar da saúde.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="text-2xl font-black text-indigo-900 dark:text-indigo-300">24h / 7</div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Na Virada do Ano</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Reconhecimento especial às guarnições de serviço.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="text-2xl font-black text-amber-600 dark:text-amber-400">2027</div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Prosperidade</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Paz, equilíbrio e retorno seguro ao lar.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CARTÃO DIGITAL */}
          {activeTab === 'cartao' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                      Personalize Seu Cartão de 2027
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Ajuste o destinatário e a mensagem para copiar no WhatsApp ou baixar em PDF.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Destinatário (opcional)
                    </label>
                    <input
                      type="text"
                      value={customRecipient}
                      onChange={(e) => setCustomRecipient(e.target.value)}
                      placeholder={`Ex.: Família ${omeOrigem} · Equipe de Serviço`}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Mensagem
                    </label>
                    <textarea
                      rows={4}
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="flex-1 min-w-[140px] px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copied ? 'Mensagem copiada' : 'Copiar p/ WhatsApp'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadPDF}
                      className="flex-1 min-w-[140px] px-4 py-2.5 bg-gradient-to-r from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download size={15} />
                      <span>Baixar Cartão PDF</span>
                    </button>
                  </div>
                </div>

                {/* Live Greeting Card Preview */}
                <div className="rounded-3xl p-1.5 bg-gradient-to-br from-slate-900 via-amber-400/75 to-indigo-950 shadow-xl">
                  <div className="bg-amber-50/70 dark:bg-slate-950 rounded-[1.35rem] overflow-hidden border border-amber-300/60">
                    <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 p-4 text-center text-white">
                      <div className="flex justify-center mb-1.5">
                        <FireworksBurstSVG className="w-12 h-12" glow={true} />
                      </div>
                      <h4 className="font-black text-base tracking-tight text-amber-200">
                        Feliz Ano Novo 2027
                      </h4>
                      <p className="text-[11px] text-slate-200 font-medium mt-0.5">
                        {omeOrigem} · PMPE
                      </p>
                    </div>
                    <div className="p-5 text-center space-y-3">
                      <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                        {greetingLine}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed min-h-[72px]">
                        {customNote || 'Escreva sua mensagem ao lado para visualizar aqui.'}
                      </p>
                      <div className="pt-3 border-t border-amber-300/40 dark:border-slate-800">
                        <p className="text-xs font-black text-slate-900 dark:text-white">{userName}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">SisCOpI · Réveillon 2027</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: METAS 2027 */}
          {activeTab === 'metas' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                    Checklist de Metas para 2027
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Marque as intenções que você quer priorizar neste novo ano. Suas marcações ficam salvas neste dispositivo.
                  </p>
                </div>
                <span className="text-xs font-bold text-amber-700 dark:text-amber-300 tabular-nums shrink-0">
                  {checkedGoals.length}/{DEFAULT_GOALS.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {DEFAULT_GOALS.map((goal) => {
                  const done = checkedGoals.includes(goal.id);
                  return (
                    <button
                      type="button"
                      key={goal.id}
                      onClick={() => toggleGoal(goal.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer ${
                        done
                          ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-400 dark:border-amber-500/70'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          done
                            ? 'bg-amber-500 border-amber-500 text-slate-950'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {done && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          done ? 'text-slate-900 dark:text-amber-100 font-semibold' : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {goal.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: SEGURANÇA RÉVEILLON */}
          {activeTab === 'seguranca' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Segurança na Virada do Ano
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Orientações rápidas para uma celebração tranquila nas ruas, estradas e residências.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                {[
                  {
                    title: 'Fogos de Artifício com Responsabilidade',
                    desc: 'Mantenha distância segura de crianças, fiação elétrica e veículos. Prefira fogos sem estampido para proteger idosos, pessoas autistas e animais.'
                  },
                  {
                    title: 'Direção Segura (Álcool e Volante Não Combinam)',
                    desc: 'Se consumir bebida alcoólica na virada, volte de transporte por aplicativo, táxi ou motorista da rodada.'
                  },
                  {
                    title: 'Eventos e Grandes Concentrações',
                    desc: 'Combine um ponto de encontro com familiares, mantenha pertences à frente do corpo e identifique crianças pequenas com telefone de contato.'
                  },
                  {
                    title: 'Energia e Proteção Residencial',
                    desc: 'Desligue luzes decorativas e aparelhos desnecessários ao sair para viajar. Verifique trancas e evite expor sua ausência em tempo real nas redes.'
                  },
                  {
                    title: 'Hidratação e Bem-Estar no Plantão',
                    desc: 'Para o efetivo de serviço, redobre a hidratação, faça pausas curtas seguras e mantenha a atenção nas vias movimentadas.'
                  }
                ].map((tip, i) => (
                  <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{tip.title}</h4>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">{tip.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: APOIO & CONTATOS */}
          {activeTab === 'apoio' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Telefones de Emergência e Apoio
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Canais oficiais disponíveis 24 horas durante as celebrações de Ano Novo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone size={18} className="text-amber-600 dark:text-amber-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 tabular-nums">190 · Polícia Militar</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Emergências e acionamento imediato de ocorrências em todo o Estado de Pernambuco.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={18} className="text-amber-600 dark:text-amber-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 tabular-nums">193 / 192 · Bombeiros & SAMU</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Resgates, incêndios, queimaduras e urgências médicas na virada do ano.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Hospital size={18} className="text-indigo-700 dark:text-indigo-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">CMH · SISMEPE · DAS PMPE</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Atendimento de saúde e assistência social ao policial militar e dependentes.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-indigo-700 dark:text-indigo-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 tabular-nums">188 · CVV Apoio Emocional</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Escuta sigilosa, gratuita e 24 horas para apoio emocional em qualquer momento do ano.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <Users size={15} className="text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="font-medium hidden sm:inline">Feliz 2027 · {omeOrigem} · Polícia Militar de Pernambuco</span>
            <span className="font-medium sm:hidden">Feliz 2027 · PMPE</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
