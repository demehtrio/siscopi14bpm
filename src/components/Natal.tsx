import React, { useState, useMemo } from 'react';
import {
  TreePine,
  Gift,
  Star,
  Snowflake,
  Sparkles,
  Heart,
  Share2,
  Download,
  Calendar,
  ShieldCheck,
  Phone,
  Users,
  Clock,
  Check,
  X,
  Info,
  Bell,
  Award,
  CheckCircle2,
  Hospital,
  AlertCircle,
  Copy
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { ASSETS } from '../assets/logos';

// --- Custom Bespoke Christmas Tree SVG ---
export const ChristmasTreeSVG = ({ className = "w-6 h-6", glow = false }: { className?: string; glow?: boolean }) => (
  <svg
    viewBox="0 0 100 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${glow ? 'drop-shadow-[0_0_12px_rgba(251,191,36,0.55)]' : 'drop-shadow-sm'}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="natalTreeTop" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#065f46" />
      </linearGradient>
      <linearGradient id="natalTreeMid" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#059669" />
        <stop offset="100%" stopColor="#064e3b" />
      </linearGradient>
      <linearGradient id="natalTreeBot" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#047857" />
        <stop offset="100%" stopColor="#022c22" />
      </linearGradient>
      <linearGradient id="natalGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
      <linearGradient id="natalTrunk" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#451a03" />
        <stop offset="50%" stopColor="#78350f" />
        <stop offset="100%" stopColor="#451a03" />
      </linearGradient>
    </defs>

    {/* Trunk */}
    <rect x="42" y="96" width="16" height="18" rx="3" fill="url(#natalTrunk)" />
    {/* Snow base accent */}
    <ellipse cx="50" cy="113" rx="22" ry="4" fill="#ffffff" opacity="0.22" />

    {/* Bottom Tier */}
    <path d="M50 50 L12 96 Q50 104 88 96 Z" fill="url(#natalTreeBot)" />
    {/* Middle Tier */}
    <path d="M50 32 L18 72 Q50 80 82 72 Z" fill="url(#natalTreeMid)" />
    {/* Top Tier */}
    <path d="M50 16 L27 48 Q50 55 73 48 Z" fill="url(#natalTreeTop)" />

    {/* Delicate Gold Garland Curves */}
    <path d="M33 43 Q50 52 67 43" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
    <path d="M25 65 Q50 76 75 65" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
    <path d="M18 89 Q50 100 82 89" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

    {/* Ornaments */}
    <circle cx="42" cy="39" r="3" fill="#ef4444" />
    <circle cx="57" cy="42" r="2.6" fill="#fbbf24" />
    <circle cx="34" cy="60" r="3.2" fill="#fbbf24" />
    <circle cx="51" cy="64" r="3.4" fill="#dc2626" />
    <circle cx="66" cy="59" r="3" fill="#f8fafc" opacity="0.92" />
    <circle cx="29" cy="84" r="3.6" fill="#dc2626" />
    <circle cx="44" cy="89" r="3.2" fill="#fde047" />
    <circle cx="59" cy="85" r="3.5" fill="#ef4444" />
    <circle cx="72" cy="82" r="3" fill="#fbbf24" />

    {/* Topper Star */}
    <path
      d="M50 2 L53.6 10.6 L62.8 11.4 L55.8 17.5 L57.9 26.5 L50 21.8 L42.1 26.5 L44.2 17.5 L37.2 11.4 L46.4 10.6 Z"
      fill="url(#natalGold)"
      className="natal-twinkle"
    />
  </svg>
);

// --- Custom Holly Sprig Accent SVG ---
export const HollySprigSVG = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    {/* Left Leaf */}
    <path
      d="M32 22 C24 10 12 10 4 16 C10 20 8 28 4 30 C14 32 24 28 32 22 Z"
      fill="#059669"
      stroke="#064e3b"
      strokeWidth="1.2"
    />
    {/* Right Leaf */}
    <path
      d="M32 22 C40 10 52 10 60 16 C54 20 56 28 60 30 C50 32 40 28 32 22 Z"
      fill="#047857"
      stroke="#064e3b"
      strokeWidth="1.2"
    />
    {/* Center Red Berries */}
    <circle cx="32" cy="24" r="4.5" fill="#dc2626" />
    <circle cx="28" cy="18" r="4" fill="#ef4444" />
    <circle cx="36" cy="18" r="4" fill="#b91c1c" />
    <circle cx="30.5" cy="22.5" r="1.2" fill="#fecaca" />
    <circle cx="26.5" cy="16.5" r="1" fill="#fecaca" />
  </svg>
);

// --- Subtle Decorative String Lights Strip ---
export const NatalLightsStrip = () => {
  const bulbs = [
    { color: '#fbbf24', delay: '0s' },
    { color: '#ef4444', delay: '0.4s' },
    { color: '#10b981', delay: '0.8s' },
    { color: '#fef08a', delay: '1.2s' },
    { color: '#dc2626', delay: '0.3s' },
    { color: '#34d399', delay: '0.9s' },
    { color: '#f59e0b', delay: '0.6s' },
    { color: '#f87171', delay: '1.4s' },
    { color: '#10b981', delay: '0.2s' },
    { color: '#fde047', delay: '1.0s' },
    { color: '#ef4444', delay: '0.5s' },
    { color: '#fbbf24', delay: '1.1s' },
  ];

  return (
    <div className="w-full flex items-center justify-around px-2 py-0.5 bg-slate-950/60 border-b border-amber-400/20 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {bulbs.map((bulb, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="w-1 h-1 bg-slate-600 rounded-t-xs" />
          <div
            className="w-2 h-2.5 rounded-full natal-twinkle"
            style={{
              backgroundColor: bulb.color,
              boxShadow: `0 0 6px ${bulb.color}`,
              animationDelay: bulb.delay
            }}
          />
        </div>
      ))}
    </div>
  );
};

// --- Gentle Ambient Snowfall Overlay ---
export const NatalSnowfall = ({ enabled }: { enabled: boolean }) => {
  const flakes = useMemo(
    () => [
      { left: '4%', size: 11, duration: '14s', delay: '-2s', opacity: 0.45, drift: '18px' },
      { left: '12%', size: 8, duration: '18s', delay: '-7s', opacity: 0.35, drift: '-14px' },
      { left: '21%', size: 12, duration: '16s', delay: '-4s', opacity: 0.4, drift: '12px' },
      { left: '31%', size: 9, duration: '20s', delay: '-11s', opacity: 0.3, drift: '-16px' },
      { left: '42%', size: 10, duration: '15s', delay: '-1s', opacity: 0.42, drift: '15px' },
      { left: '53%', size: 7, duration: '22s', delay: '-9s', opacity: 0.28, drift: '-12px' },
      { left: '64%', size: 13, duration: '17s', delay: '-5s', opacity: 0.38, drift: '20px' },
      { left: '74%', size: 9, duration: '19s', delay: '-13s', opacity: 0.34, drift: '-18px' },
      { left: '84%', size: 11, duration: '15s', delay: '-3s', opacity: 0.4, drift: '14px' },
      { left: '93%', size: 8, duration: '21s', delay: '-8s', opacity: 0.32, drift: '-15px' },
    ],
    []
  );

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[120] overflow-hidden select-none" aria-hidden="true">
      {flakes.map((flake, idx) => (
        <span
          key={idx}
          className="natal-snowflake absolute -top-6 text-sky-200/80 dark:text-white/75"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            ['--natal-drift' as string]: flake.drift
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

// --- Compact Natal Emblem / Badge ---
export const NatalEmblem = ({ size = 26, className = "" }: { size?: number; className?: string }) => (
  <div
    style={{ width: size, height: size }}
    className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-red-700 via-red-800 to-emerald-900 text-amber-200 shadow-md shadow-red-900/30 border border-amber-300/35 shrink-0 ${className}`}
  >
    <TreePine size={Math.round(size * 0.62)} className="text-amber-200 drop-shadow-sm" />
  </div>
);

// --- Helper: Days until Christmas / New Year ---
const getHolidayCountdown = () => {
  const now = new Date();
  const year = now.getFullYear();
  const christmas = new Date(year, 11, 25, 0, 0, 0);
  const newYear = new Date(year + 1, 0, 1, 0, 0, 0);

  const startOfToday = new Date(year, now.getMonth(), now.getDate()).getTime();
  const daysToChristmas = Math.round((christmas.getTime() - startOfToday) / (1000 * 60 * 60 * 24));
  const daysToNewYear = Math.round((newYear.getTime() - startOfToday) / (1000 * 60 * 60 * 24));

  if (daysToChristmas > 1) {
    return { label: `Faltam ${daysToChristmas} dias para o Natal`, isChristmasDay: false, daysToChristmas, daysToNewYear };
  }
  if (daysToChristmas === 1) {
    return { label: 'Véspera de Natal amanhã', isChristmasDay: false, daysToChristmas, daysToNewYear };
  }
  if (daysToChristmas === 0) {
    return { label: 'Hoje é Natal! Boas Festas', isChristmasDay: true, daysToChristmas: 0, daysToNewYear };
  }
  if (daysToNewYear > 0) {
    return { label: `Faltam ${daysToNewYear} dias para ${year + 1}`, isChristmasDay: false, daysToChristmas, daysToNewYear };
  }
  return { label: 'Boas Festas & Feliz Ano Novo', isChristmasDay: false, daysToChristmas, daysToNewYear };
};

// --- Top Festive Bar ---
export const NatalTopBar = ({
  onOpenModal,
  snowEnabled,
  onToggleSnow
}: {
  onOpenModal: (tab?: string) => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
}) => {
  const countdown = useMemo(() => getHolidayCountdown(), []);

  return (
    <div className="sticky top-0 z-[160] shadow-lg">
      <div className="bg-gradient-to-r from-emerald-950 via-red-950 to-emerald-950 text-white border-b border-amber-400/35 px-3 py-2 flex items-center justify-between transition-colors">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="bg-red-950/90 p-1 rounded-xl border border-amber-400/50 shadow-inner flex items-center justify-center shrink-0">
              <NatalEmblem size={20} />
            </div>
            <div className="flex items-center gap-2 flex-wrap min-w-0">
              <span className="font-black text-amber-50 uppercase tracking-wider text-[10px] sm:text-xs bg-gradient-to-r from-red-700 via-red-600 to-amber-700 px-2.5 py-0.5 rounded-full border border-amber-300/40 shadow-sm shrink-0 flex items-center gap-1 whitespace-nowrap">
                <Star size={11} className="text-amber-200 fill-amber-200" />
                NATAL 2026
              </span>
              <span className="font-semibold text-amber-50/95 text-xs sm:text-sm truncate">
                {countdown.label} · Boas Festas à família PMPE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSnow}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold text-xs transition-all border cursor-pointer whitespace-nowrap shrink-0 ${
                snowEnabled
                  ? 'bg-white/15 hover:bg-white/25 text-amber-100 border-amber-300/40'
                  : 'bg-white/5 hover:bg-white/15 text-slate-300 border-white/15'
              }`}
              title={snowEnabled ? 'Desativar efeito de neve' : 'Ativar efeito de neve'}
              aria-pressed={snowEnabled}
            >
              <Snowflake size={12} className={snowEnabled ? 'text-sky-200' : 'text-slate-400'} />
              <span className="hidden lg:inline">{snowEnabled ? 'Neve ligada' : 'Neve desligada'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('seguranca')}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-emerald-900/70 hover:bg-emerald-800/80 text-emerald-100 rounded-lg font-semibold text-xs transition-all border border-emerald-400/35 cursor-pointer whitespace-nowrap shrink-0"
              title="Dicas de segurança e prevenção no fim de ano"
            >
              <ShieldCheck size={12} className="text-amber-200" />
              <span>Dicas Fim de Ano</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('cartao')}
              className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-lg font-black text-xs transition-all shadow-md shadow-amber-900/30 active:scale-95 border border-amber-200/60 cursor-pointer whitespace-nowrap shrink-0"
              title="Abrir cartão digital e mensagem de Natal para compartilhar"
            >
              <Gift size={13} className="text-slate-950" />
              <span className="hidden sm:inline">Cartão de Natal</span>
              <span className="sm:hidden">Cartão</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('mensagem')}
              className="flex items-center gap-1 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-amber-50 rounded-lg font-bold text-xs transition-all border border-amber-300/30 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles size={13} className="text-amber-300" />
              <span className="hidden md:inline">Mensagem</span>
              <span className="md:hidden">Natal</span>
            </button>
          </div>
        </div>
      </div>
      <NatalLightsStrip />
    </div>
  );
};

// --- Featured Dashboard Banner ---
export const NatalBanner = ({
  onOpenModal,
  omeOrigem = '14º BPM'
}: {
  onOpenModal: (tab?: string) => void;
  omeOrigem?: string;
}) => {
  const countdown = useMemo(() => getHolidayCountdown(), []);

  return (
    <div className="p-6 sm:p-8 bg-gradient-to-br from-emerald-950 via-red-950 to-slate-950 text-white rounded-[2.5rem] border border-amber-400/35 shadow-2xl overflow-hidden relative mb-8 group">
      {/* Decorative soft ambient glows */}
      <div className="absolute top-0 right-0 p-28 bg-amber-400/12 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 p-24 bg-emerald-500/12 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -right-6 -bottom-10 opacity-15 pointer-events-none group-hover:scale-105 transition-transform duration-500">
        <ChristmasTreeSVG className="w-72 h-72" />
      </div>

      {/* Subtle top gold hairline */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 via-amber-400 to-red-600" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-900 via-emerald-950 to-red-950 rounded-2xl flex items-center justify-center border border-amber-300/45 shadow-xl shadow-black/30 shrink-0 p-2 group-hover:scale-105 transition-transform">
            <ChristmasTreeSVG className="w-full h-full" glow={true} />
          </div>
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-wide text-amber-200/95">
              <span>Natal 2026</span>
              <span aria-hidden="true" className="text-amber-400/60">·</span>
              <span>{omeOrigem} · PMPE</span>
              <span aria-hidden="true" className="text-amber-400/60">·</span>
              <span className="tabular-nums text-emerald-200">{countdown.label}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight [text-wrap:balance]">
              Feliz Natal e um Próspero Ano Novo à Família Policial Militar
            </h3>

            <p className="text-amber-50/90 text-xs sm:text-sm font-medium leading-relaxed">
              Neste fim de ano, celebramos a união, a solidariedade e a dedicação de cada policial militar que protege Pernambuco — inclusive daqueles que permanecem de serviço enquanto o mundo comemora em família.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-amber-100/85">
              <span>Paz e União</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Gratidão à Tropa</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Segurança no Fim de Ano</span>
              <span aria-hidden="true" className="text-amber-400/50">·</span>
              <span>Apoio às Famílias</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full lg:w-auto shrink-0 relative z-10">
          <button
            type="button"
            onClick={() => onOpenModal('cartao')}
            className="px-5 py-3.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-black rounded-xl shadow-lg shadow-amber-950/40 transition-all text-center flex items-center justify-center gap-2 active:scale-95 text-sm border border-amber-200/70 cursor-pointer whitespace-nowrap"
          >
            <Gift size={16} className="text-slate-950" />
            <span>Cartão de Natal</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('seguranca')}
            className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-amber-50 font-bold rounded-xl border border-amber-300/35 transition-all text-center flex items-center justify-center gap-2 active:scale-95 text-sm cursor-pointer whitespace-nowrap"
          >
            <ShieldCheck size={16} className="text-emerald-300" />
            <span>Dicas Fim de Ano</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Full Festive Modal ---
export const NatalModal = ({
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
    'Que a luz do Natal renove nossas forças, proteja nossas viaturas e abençoe cada família com saúde, paz e esperança em 2027.'
  );

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  const greetingLine = customRecipient.trim()
    ? `Para: ${customRecipient.trim()}`
    : `Para toda a família ${omeOrigem} · PMPE`;

  const handleCopyMessage = () => {
    const text =
      `*FELIZ NATAL E PRÓSPERO 2027 — ${omeOrigem} / PMPE*\n\n` +
      `${greetingLine}\n\n` +
      `${customNote}\n\n` +
      `Nossa gratidão especial aos guerreiros e guerreiras que permanecem de prontidão durante as festas de fim de ano, cuidando da segurança da sociedade.\n\n` +
      `Que 2027 traga saúde, união, conquistas e retorno seguro ao lar após cada turno.\n\n` +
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

      // Deep Evergreen Background
      doc.setFillColor(6, 78, 59);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');

      // Inner Cream Card Frame
      doc.setFillColor(255, 253, 247);
      doc.roundedRect(8, 8, pageWidth - 16, pageHeight - 16, 4, 4, 'F');

      // Crimson Top Accent Band
      doc.setFillColor(153, 27, 27);
      doc.rect(8, 12, pageWidth - 16, 26, 'F');

      // Gold Thin Rules
      doc.setDrawColor(217, 119, 6);
      doc.setLineWidth(0.7);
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
        console.warn('Logos no PDF natalino:', err);
      }

      // Header text
      doc.setTextColor(254, 240, 138);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(17);
      doc.text('FELIZ NATAL E PRÓSPERO 2027', pageWidth / 2, 24, { align: 'center' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(255, 255, 255);
      doc.text(`${omeOrigem} · Polícia Militar de Pernambuco`, pageWidth / 2, 32, { align: 'center' });

      // Recipient
      doc.setTextColor(153, 27, 27);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(greetingLine, pageWidth / 2, 54, { align: 'center' });

      // Message body
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      const wrapped = doc.splitTextToSize(customNote, pageWidth - 54);
      doc.text(wrapped, pageWidth / 2, 66, { align: 'center' });

      // Secondary tribute
      doc.setFontSize(9);
      doc.setTextColor(6, 95, 70);
      const tribute =
        'Homenagem especial a todos os policiais militares em serviço neste fim de ano e às suas famílias.';
      doc.text(tribute, pageWidth / 2, 102, { align: 'center' });

      // Signature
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
      doc.text(`SisCOpI · ${omeOrigem} · Dezembro de 2026`, pageWidth / 2, 129, { align: 'center' });

      doc.save('Cartao_Natal_2026_PMPE.pdf');
    } catch (error) {
      console.error('Erro ao gerar cartão de Natal em PDF:', error);
    }
  };

  if (!isOpen) return null;

  const tabs = [
    { id: 'mensagem', label: 'Mensagem', icon: <Heart size={13} /> },
    { id: 'cartao', label: 'Cartão Digital', icon: <Gift size={13} /> },
    { id: 'plantao', label: 'Plantão & Família', icon: <Users size={13} /> },
    { id: 'seguranca', label: 'Segurança', icon: <ShieldCheck size={13} /> },
    { id: 'apoio', label: 'Apoio & Contatos', icon: <Phone size={13} /> },
  ];

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-amber-300/50 dark:border-amber-700/40 rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 transition-colors">

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-red-950 to-emerald-950 text-white p-5 sm:p-6 relative border-b border-amber-400/35 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-red-800 to-emerald-950 rounded-2xl flex items-center justify-center border border-amber-300/45 shadow-lg p-1.5 shrink-0">
                <ChristmasTreeSVG className="w-full h-full" glow={true} />
              </div>
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold text-amber-200/95">
                  <span>Boas Festas</span>
                  <span aria-hidden="true" className="text-amber-400/60">·</span>
                  <span>{omeOrigem} · PMPE</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Natal 2026 & Ano Novo
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="p-2 sm:px-3 sm:py-2 bg-emerald-900/70 hover:bg-emerald-800/80 text-amber-50 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all border border-amber-300/30 cursor-pointer whitespace-nowrap"
                title="Copiar mensagem de Natal para WhatsApp"
              >
                {copied ? <Check size={16} className="text-emerald-300" /> : <Share2 size={16} />}
                <span className="hidden sm:inline">{copied ? 'Copiado!' : 'Compartilhar'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPDF}
                className="p-2 sm:px-3 sm:py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 rounded-xl font-black text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer whitespace-nowrap"
                title="Baixar cartão de Natal em PDF"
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
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md border border-amber-200/60'
                    : 'bg-white/10 hover:bg-white/15 text-amber-100 border border-transparent'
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
              <div className="p-6 bg-gradient-to-br from-emerald-50 via-amber-50/60 to-red-50/60 dark:from-emerald-950/40 dark:via-slate-800/80 dark:to-red-950/35 rounded-3xl border border-amber-200 dark:border-amber-800/40 flex flex-col md:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-900 to-red-950 rounded-3xl flex items-center justify-center p-3 shrink-0 shadow-lg border border-amber-300/40">
                  <ChristmasTreeSVG className="w-full h-full" glow={true} />
                </div>
                <div className="space-y-2 text-center md:text-left flex-1">
                  <div className="text-xs font-bold text-red-800 dark:text-amber-300">
                    Mensagem de Fim de Ano · {omeOrigem}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight [text-wrap:balance]">
                    Gratidão por Um Ano Inteiro de Serviço e Proteção
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Chegamos ao final de 2026 com o coração grato a cada integrante do <strong>{omeOrigem}</strong> e da <strong>PMPE</strong>. Em cada turno de chuva ou sol, em cada ocorrência atendida e em cada patrulhamento realizado, o compromisso com a vida falou mais alto.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center tabular-nums">
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="text-2xl font-black text-red-800 dark:text-red-400">25 Dez</div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Natal de Luz</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Tempo de esperança, gratidão e união familiar.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="text-2xl font-black text-emerald-800 dark:text-emerald-400">24h / 7</div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Prontidão Contínua</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Respeito especial a quem atua nos plantões festivos.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="text-2xl font-black text-amber-700 dark:text-amber-400">2027</div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">Novo Ciclo</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Saúde, paz e segurança em todas as missões.</p>
                </div>
              </div>

              <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                <HollySprigSVG className="w-10 h-6 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Desejamos que as celebrações de Natal fortaleçam os laços entre irmãos de farda e tragam serenidade para os lares de cada militar e servidor. Você pode personalizar e baixar o <strong>Cartão Digital</strong> na aba ao lado para enviar à equipe ou à família.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: CARTÃO DIGITAL */}
          {activeTab === 'cartao' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Customization Form */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                      Personalize Seu Cartão de Natal
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Edite o destinatário e a mensagem, depois copie para o WhatsApp ou baixe em PDF.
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
                      placeholder={`Ex.: Equipe Alpha · Família ${omeOrigem}`}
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
                      className="flex-1 min-w-[140px] px-4 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copied ? 'Mensagem copiada' : 'Copiar p/ WhatsApp'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadPDF}
                      className="flex-1 min-w-[140px] px-4 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download size={15} />
                      <span>Baixar Cartão PDF</span>
                    </button>
                  </div>
                </div>

                {/* Live Greeting Card Preview */}
                <div className="rounded-3xl p-1.5 bg-gradient-to-br from-emerald-900 via-amber-500/70 to-red-900 shadow-xl">
                  <div className="bg-amber-50 dark:bg-slate-950 rounded-[1.35rem] overflow-hidden border border-amber-300/60">
                    <div className="bg-gradient-to-r from-red-900 via-red-800 to-emerald-900 p-4 text-center text-white">
                      <div className="flex justify-center mb-1.5">
                        <ChristmasTreeSVG className="w-12 h-12" glow={true} />
                      </div>
                      <h4 className="font-black text-base tracking-tight text-amber-200">
                        Feliz Natal e Próspero 2027
                      </h4>
                      <p className="text-[11px] text-white/90 font-medium mt-0.5">
                        {omeOrigem} · PMPE
                      </p>
                    </div>
                    <div className="p-5 text-center space-y-3">
                      <p className="text-xs font-bold text-red-800 dark:text-amber-300">
                        {greetingLine}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed min-h-[72px]">
                        {customNote || 'Escreva sua mensagem ao lado para visualizar aqui.'}
                      </p>
                      <div className="pt-3 border-t border-amber-300/40 dark:border-slate-800">
                        <p className="text-xs font-black text-slate-900 dark:text-white">{userName}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">SisCOpI · Dezembro de 2026</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PLANTÃO & FAMÍLIA */}
          {activeTab === 'plantao' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Cuidado com Quem Está de Serviço no Natal
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pequenas atitudes tornam a escala de fim de ano mais leve, humana e segura.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {[
                  {
                    icon: <Heart size={16} className="text-red-700 dark:text-red-400" />,
                    title: 'Presença Mesmo à Distância',
                    desc: 'Combine uma ligação ou videochamada breve com a família na véspera de Natal durante o intervalo seguro do serviço.'
                  },
                  {
                    icon: <Clock size={16} className="text-emerald-700 dark:text-emerald-400" />,
                    title: 'Alimentação & Hidratação',
                    desc: 'Nas noites quentes de dezembro, priorize refeições leves, bastante água e descanso adequado antes de assumir a viatura.'
                  },
                  {
                    icon: <Users size={16} className="text-amber-700 dark:text-amber-400" />,
                    title: 'União na Guarnição',
                    desc: 'Compartilhe o espírito fraterno com os colegas de plantão. Um cumprimento sincero ou uma ceia simples fortalecem a tropa.'
                  },
                  {
                    icon: <Bell size={16} className="text-red-700 dark:text-red-400" />,
                    title: 'Atenção Redobrada nas Vias',
                    desc: 'O fluxo de trânsito e o consumo de álcool aumentam nas festividades. Mantenha direção defensiva e foco total na segurança.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-2">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      {item.icon}
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SEGURANÇA NO FIM DE ANO */}
          {activeTab === 'seguranca' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Orientações de Segurança para Natal e Réveillon
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Recomendações práticas para compartilhar com familiares, vizinhos e a comunidade.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                {[
                  {
                    title: 'Viagens e Residência',
                    desc: 'Revise pneus, freios e faróis antes de pegar a estrada. Evite divulgar em tempo real nas redes sociais que a casa está vazia.'
                  },
                  {
                    title: 'Álcool e Direção Não Combinam',
                    desc: 'Se for beber, utilize transporte por aplicativo, táxi ou defina um motorista da rodada. Proteja sua vida e a de terceiros.'
                  },
                  {
                    title: 'Decoração e Energia Elétrica',
                    desc: 'Verifique a qualidade dos pisca-piscas, evite sobrecarregar benjamins e desligue as luzes natalinas antes de dormir ou sair de casa.'
                  },
                  {
                    title: 'Fogos de Artifício',
                    desc: 'Mantenha distância segura de crianças, animais e rede elétrica. Prefira fogos sem estampido para cuidar de idosos, bebês, autistas e pets.'
                  },
                  {
                    title: 'Compras e Comércio Movimentado',
                    desc: 'Mantenha bolsas e celulares à frente do corpo, evite exibir grandes quantias em espécie e redobre a atenção ao entrar e sair do veículo.'
                  }
                ].map((tip, i) => (
                  <div key={i} className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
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
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Telefones de Emergência e Rede de Apoio
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Em qualquer necessidade durante as festas de fim de ano, acione os canais oficiais.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone size={18} className="text-red-700 dark:text-red-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 tabular-nums">190 · Polícia Militar</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Acionamento imediato de ocorrências e emergências policiais em todo o Estado de Pernambuco, 24 horas.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={18} className="text-amber-600 dark:text-amber-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 tabular-nums">193 / 192 · Bombeiros & SAMU</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Incêndios, resgates, acidentes de trânsito e urgências médicas graves durante as festividades.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Hospital size={18} className="text-emerald-700 dark:text-emerald-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">CMH · SISMEPE · DAS PMPE</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Atendimento médico, suporte psicossocial e orientação assistencial para o policial militar e seus dependentes.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Award size={18} className="text-emerald-700 dark:text-emerald-400" />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 tabular-nums">188 · CVV Apoio Emocional</h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Acolhimento sigiloso, gratuito e 24 horas. As festas de fim de ano podem ser difíceis para algumas pessoas — você não está sozinho.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <HollySprigSVG className="w-7 h-5 shrink-0" />
            <span className="font-medium hidden sm:inline">Feliz Natal e um Próspero 2027 · {omeOrigem} · PMPE</span>
            <span className="font-medium sm:hidden">Natal 2026 · PMPE</span>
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
