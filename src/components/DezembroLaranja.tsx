import React, { useState } from 'react';
import {
  Ribbon,
  Sun,
  Umbrella,
  Eye,
  HeartPulse,
  Stethoscope,
  Sparkles,
  ShieldCheck,
  Download,
  Check,
  X,
  Phone,
  Info,
  AlertCircle,
  Activity,
  CheckCircle2,
  Hospital,
  Award,
  HelpCircle,
  Share2,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { ASSETS } from '../assets/logos';

// --- Iconic Orange Awareness Ribbon SVG Component ---
export const OrangeRibbonSVG = ({ className = "w-6 h-6", glow = false }: { className?: string; glow?: boolean }) => (
  <svg
    viewBox="0 0 100 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${glow ? 'drop-shadow-[0_0_10px_rgba(249,115,22,0.7)]' : 'drop-shadow-sm'}`}
  >
    <defs>
      <linearGradient id="orangeRibbonGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fb923c" />
        <stop offset="50%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#c2410c" />
      </linearGradient>
      <linearGradient id="orangeRibbonGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fdba74" />
        <stop offset="60%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#ea580c" />
      </linearGradient>
      <linearGradient id="orangeRibbonLoop" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fed7aa" />
        <stop offset="40%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#c2410c" />
      </linearGradient>
    </defs>
    {/* Left Ribbon Leg */}
    <path
      d="M32 60 L14 112 C13 115 16 117 19 116 L40 100 L50 78 Z"
      fill="url(#orangeRibbonGrad1)"
      opacity="0.95"
    />
    {/* Right Ribbon Leg (Overlaps left) */}
    <path
      d="M68 60 L86 112 C87 115 84 117 81 116 L60 100 L50 78 Z"
      fill="url(#orangeRibbonGrad2)"
    />
    {/* Top Awareness Loop */}
    <path
      d="M50 8 C33 8 20 22 22 45 C23 60 35 72 50 88 C65 72 77 60 78 45 C80 22 67 8 50 8 Z"
      fill="url(#orangeRibbonLoop)"
    />
    {/* Inner Cutout Hole */}
    <path
      d="M50 24 C41 24 35 32 36 43 C37 51 44 60 50 70 C56 60 63 51 64 43 C65 32 59 24 50 24 Z"
      fill="#0f172a"
      className="fill-slate-900"
    />
    {/* Highlight shine */}
    <path
      d="M48 12 C37 13 28 24 30 38 C30.5 42 33 46 36 50"
      stroke="#ffffff"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.6"
    />
  </svg>
);

// --- Dezembro Laranja Emblem / Badge ---
export const DezembroLaranjaEmblem = ({ size = 26, className = "" }: { size?: number; className?: string }) => (
  <div
    style={{ width: size, height: size }}
    className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 text-white shadow-md shadow-orange-500/25 shrink-0 ${className}`}
  >
    <Ribbon size={Math.round(size * 0.65)} className="text-white drop-shadow-sm" />
  </div>
);

// --- Top Alert Bar ---
export const DezembroLaranjaTopBar = ({ onOpenModal }: { onOpenModal: (tab?: string) => void }) => {
  return (
    <div className="bg-gradient-to-r from-slate-950 via-orange-950 to-slate-950 text-white shadow-lg border-b border-orange-500/35 px-3 py-2 flex items-center justify-between sticky top-0 z-[160] transition-all">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="bg-orange-950/90 p-1 rounded-xl border border-orange-400/50 shadow-inner flex items-center justify-center shrink-0">
            <DezembroLaranjaEmblem size={20} />
          </div>
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <span className="font-black text-white uppercase tracking-wider text-[10px] sm:text-xs bg-gradient-to-r from-orange-500 via-amber-600 to-orange-600 px-2.5 py-0.5 rounded-full border border-orange-300/40 shadow-sm shrink-0 flex items-center gap-1 whitespace-nowrap">
              <Sun size={11} className="text-amber-100" />
              DEZEMBRO LARANJA
            </span>
            <span className="font-bold text-orange-100 text-xs sm:text-sm truncate">
              Prevenção e Detecção Precoce do Câncer de Pele • SBD & PMPE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onOpenModal('abcde')}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-orange-500/20 hover:bg-orange-500/30 text-orange-200 rounded-lg font-bold text-xs transition-all border border-orange-500/40 cursor-pointer whitespace-nowrap shrink-0"
            title="Aprenda a identificar pintas suspeitas com a Regra do ABCDE"
          >
            <Eye size={12} className="text-amber-300" />
            <span>Regra ABCDE</span>
          </button>
          <button
            onClick={() => onOpenModal('prevencao')}
            className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-lg font-black text-xs transition-all shadow-md shadow-orange-500/20 active:scale-95 border border-orange-300/50 cursor-pointer whitespace-nowrap shrink-0"
            title="Dicas de fotoproteção e cuidados sob o sol no serviço operacional"
          >
            <Sun size={13} className="text-white" />
            <span className="hidden sm:inline">Proteção Solar</span>
            <span className="sm:hidden">Proteção</span>
          </button>
          <button
            onClick={() => onOpenModal('geral')}
            className="flex items-center gap-1 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-orange-100 rounded-lg font-bold text-xs transition-all border border-orange-400/30 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles size={13} className="text-amber-300" />
            <span className="hidden md:inline">Guia Completo</span>
            <span className="md:hidden">Guia</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Featured Dashboard Banner ---
export const DezembroLaranjaBanner = ({ onOpenModal }: { onOpenModal: (tab?: string) => void }) => {
  return (
    <div className="p-6 sm:p-8 bg-gradient-to-br from-slate-950 via-orange-950/95 to-amber-950 text-white rounded-[2.5rem] border border-orange-500/40 shadow-2xl overflow-hidden relative mb-8 group">
      {/* Decorative background watermark */}
      <div className="absolute -right-8 -bottom-12 opacity-10 pointer-events-none group-hover:scale-105 group-hover:rotate-3 transition-transform duration-700">
        <OrangeRibbonSVG className="w-96 h-96" />
      </div>
      <div className="absolute top-0 right-0 p-24 bg-orange-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 p-20 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 rounded-2xl flex items-center justify-center border border-orange-300/40 shadow-xl shadow-orange-600/25 shrink-0 p-2.5 group-hover:scale-105 transition-transform">
            <OrangeRibbonSVG className="w-full h-full" glow={true} />
          </div>
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black bg-gradient-to-r from-orange-500 to-amber-600 text-white border border-orange-300/40 px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                <Sun size={11} className="text-white" />
                CAMPANHA DEZEMBRO LARANJA
              </span>
              <span className="text-[10px] font-bold text-orange-200/90 uppercase tracking-widest flex items-center gap-1">
                <span>SOCIEDADE BRASILEIRA DE DERMATOLOGIA (SBD) • PMPE</span>
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
              <span>Proteja Sua Pele, Curta o Sol com Segurança</span>
            </h3>

            <p className="text-orange-100/90 text-xs sm:text-sm font-medium leading-relaxed">
              O <strong>Dezembro Laranja</strong> é a campanha nacional liderada pela <strong>Sociedade Brasileira de Dermatologia (SBD)</strong> para prevenir e detectar precocemente o <strong>câncer de pele</strong> — o tipo de câncer mais frequente no Brasil. No patrulhamento sob sol intenso, proteger a pele é missão diária: detectado no início, as chances de cura superam <strong>90%</strong>.
            </p>

            {/* Quick indicators */}
            <div className="pt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-orange-200/90">
              <span className="flex items-center gap-1 text-amber-300">
                <Ribbon size={12} className="text-orange-400" /> Laço Laranja da Prevenção
              </span>
              <span aria-hidden="true" className="text-orange-400/60">·</span>
              <span className="flex items-center gap-1 text-orange-200">
                <Sun size={12} className="text-amber-300" /> Protetor Solar FPS 30+
              </span>
              <span aria-hidden="true" className="text-orange-400/60">·</span>
              <span className="flex items-center gap-1 text-yellow-200">
                <Eye size={12} className="text-yellow-300" /> Regra do ABCDE
              </span>
              <span aria-hidden="true" className="text-orange-400/60">·</span>
              <span className="flex items-center gap-1 text-emerald-200">
                <Hospital size={12} className="text-emerald-300" /> Atendimento SBD / CMH
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full lg:w-auto shrink-0 relative z-10">
          <button
            onClick={() => onOpenModal('geral')}
            className="px-5 py-3.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-700 text-white font-black rounded-xl shadow-lg shadow-orange-500/25 transition-all text-center flex items-center justify-center gap-2 active:scale-95 text-sm border border-orange-300/40 cursor-pointer whitespace-nowrap"
            title="Abrir o Guia Completo do Dezembro Laranja"
          >
            <Sparkles size={16} className="text-white" />
            <span>Guia Dezembro Laranja</span>
          </button>

          <button
            onClick={() => onOpenModal('abcde')}
            className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-orange-100 font-bold rounded-xl border border-orange-400/30 transition-all text-center flex items-center justify-center gap-2 active:scale-95 text-sm cursor-pointer whitespace-nowrap"
          >
            <Eye size={16} className="text-amber-300" />
            <span>Regra ABCDE & Sinais</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Full Educational & Informational Modal ---
export const DezembroLaranjaModal = ({
  isOpen,
  onClose,
  initialTab = 'geral'
}: {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [copied, setCopied] = useState<boolean>(false);
  const [checkedAbcde, setCheckedAbcde] = useState<string[]>([]);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  const toggleAbcdeCheck = (letter: string) => {
    setCheckedAbcde((prev) =>
      prev.includes(letter) ? prev.filter((item) => item !== letter) : [...prev, letter]
    );
  };

  // WhatsApp Message Sharer
  const handleCopyMessage = () => {
    const text = `🧡 *CAMPANHA DEZEMBRO LARANJA - SBD & PMPE* 🧡\n` +
      `☀️ *Prevenção e Diagnóstico Precoce do Câncer de Pele*\n\n` +
      `Liderada pela *Sociedade Brasileira de Dermatologia (SBD)*, a campanha Dezembro Laranja alerta sobre os cuidados essenciais com a pele, especialmente para quem atua exposto ao sol.\n\n` +
      `📌 *COMO SE PROTEGER NO DIA A DIA E NO SERVIÇO:*\n` +
      `1️⃣ *Filtro Solar (FPS 30 ou maior):* Aplique diariamente nas áreas expostas (rosto, orelhas, pescoço, nuca e braços) e reaplique a cada 2 horas ou após suor intenso.\n` +
      `2️⃣ *Horário Crítico:* Redobre a proteção entre *10h e 16h*, quando a radiação UVB é mais intensa.\n` +
      `3️⃣ *Barreiras Físicas:* Utilize cobertura/boné, óculos com proteção UV e vestimentas adequadas (mangas longas/UV50+).\n` +
      `4️⃣ *Regra do ABCDE (Autoexame de Pintas):*\n` +
      `• *A*ssimetria (metades diferentes)\n` +
      `• *B*ordas irregulares\n` +
      `• *C*or variável (vários tons na mesma pinta)\n` +
      `• *D*iâmetro maior que 6mm\n` +
      `• *E*volução (mudança de tamanho, forma ou cor)\n\n` +
      `⚠️ *ATENÇÃO:* Feridas que não cicatrizam após 4 semanas ou manchas que sangram e formam crostas exigem avaliação dermatológica imediata. Detectado cedo, a cura supera *90%*!\n\n` +
      `🏥 *ATENDIMENTO:*\n` +
      `• CMH / SISMEPE (Ambulatório de Dermatologia PMPE)\n` +
      `• Mutirões e orientação da Sociedade Brasileira de Dermatologia (SBD)\n` +
      `• Rede Pública de Saúde (SUS) e Disque Saúde 136\n\n` +
      `🧴 *Compartilhe com seus irmãos de farda, familiares e amigos! Proteger a pele é proteger a vida.*`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // PDF Exporter
  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Header Banner (Deep Burnt Orange)
      doc.setFillColor(154, 52, 18); // Orange 800
      doc.rect(0, 0, pageWidth, 42, 'F');

      // Accent Stripe
      doc.setFillColor(249, 115, 22); // Orange 500
      doc.rect(0, 42, pageWidth, 2.5, 'F');

      // Logos
      try {
        if (ASSETS.LOGO_PMPE) {
          doc.addImage(ASSETS.LOGO_PMPE, 'PNG', 12, 6, 28, 28);
        }
        if (ASSETS.LOGO_14BPM) {
          doc.addImage(ASSETS.LOGO_14BPM, 'PNG', pageWidth - 40, 6, 28, 28);
        }
      } catch (err) {
        console.warn("Logos no PDF:", err);
      }

      // Title & Subtitle
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text('CAMPANHA DEZEMBRO LARANJA • PMPE', pageWidth / 2, 18, { align: 'center' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text('GUIA DE PREVENÇÃO E DETECÇÃO PRECOCE DO CÂNCER DE PELE (SBD)', pageWidth / 2, 26, { align: 'center' });
      doc.setFontSize(8);
      doc.text('Diretoria de Saúde (DS) • Centro Médico Hospitalar (CMH) • 14º BPM', pageWidth / 2, 33, { align: 'center' });

      // Body Section
      let currentY = 54;

      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text('1. Sobre o Dezembro Laranja & O Câncer de Pele', 14, currentY);
      currentY += 6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const introText =
        "O Dezembro Laranja é a campanha anual liderada pela Sociedade Brasileira de Dermatologia (SBD) desde 2014 " +
        "para conscientizar a população brasileira sobre a prevenção e o diagnóstico precoce do câncer de pele. " +
        "Correspondendo a cerca de 30% de todos os tumores malignos registrados no Brasil (INCA), é o câncer mais incidente no país. " +
        "A exposição crônica e desprotegida à radiação ultravioleta (UV) durante o patrulhamento ostensivo, operações diurnas e lazer " +
        "é o principal fator de risco. Quando identificado em estágio inicial, as chances de cura ultrapassam 90%.";

      const splitIntro = doc.splitTextToSize(introText, pageWidth - 28);
      doc.text(splitIntro, 14, currentY);
      currentY += splitIntro.length * 4.5 + 6;

      // ABCDE Box
      doc.setFillColor(255, 247, 237); // orange-50
      doc.roundedRect(14, currentY, pageWidth - 28, 50, 3, 3, 'F');
      doc.setDrawColor(253, 186, 116); // orange-300
      doc.roundedRect(14, currentY, pageWidth - 28, 50, 3, 3, 'D');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(194, 65, 12);
      doc.text('REGRA DO ABCDE PARA IDENTIFICAR SINAIS SUSPEITOS:', 20, currentY + 8);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);

      doc.text('• A - ASSIMETRIA: Uma metade da pinta ou mancha é diferente da outra.', 20, currentY + 16);
      doc.text('• B - BORDAS IRREGULARES: Contorno mal definido, serrilhado ou recortado.', 20, currentY + 23);
      doc.text('• C - COR VARIÁVEL: Presença de vários tons na mesma lesão (preto, marrom, branco, vermelho).', 20, currentY + 30);
      doc.text('• D - DIÂMETRO: Lesões maiores que 6 milímetros (tamanho aproximado da borracha de um lápis).', 20, currentY + 37);
      doc.text('• E - EVOLUÇÃO: Pinta que muda de tamanho, formato, cor, começa a coçar, sangrar ou doer.', 20, currentY + 44);

      currentY += 58;

      // Photoprotection rules
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text('2. Medidas Essenciais de Fotoproteção para o Efetivo', 14, currentY);
      currentY += 6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const protecaoText =
        "• Usar protetor solar FPS 30 ou superior (amplo espectro UVA/UVB) diariamente, inclusive em dias nublados;\n" +
        "• Reaplicar o protetor a cada 2 horas ou após transpiração intensa em serviço externo;\n" +
        "• Não esquecer áreas frequentemente ignoradas: orelhas, nuca, dorso das mãos, lábios (protetor labial FPS) e couro cabeludo;\n" +
        "• Utilizar barreiras físicas sempre que possível: cobertura/boné, óculos com filtro UV e camisas de manga longa/UV50+;\n" +
        "• Evitar exposição direta desprotegida nos horários de pico de radiação UV (das 10h às 16h).";

      const splitProtecao = doc.splitTextToSize(protecaoText, pageWidth - 28);
      doc.text(splitProtecao, 14, currentY);
      currentY += splitProtecao.length * 4.5 + 6;

      // Channels
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text('3. Onde Buscar Avaliação Dermatológica', 14, currentY);
      currentY += 6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const canaisText =
        "• SISMEPE / CMH (Centro Médico Hospitalar Derby): Consultas com Dermatologia e Clínica Médica.\n" +
        "• Diretoria de Saúde (DS) e Diretoria de Assistência Social (DAS) da PMPE.\n" +
        "• Campanha Nacional da Sociedade Brasileira de Dermatologia (SBD) — www.sbd.org.br.\n" +
        "• Unidades Básicas de Saúde (SUS) e Disque Saúde 136.";

      const splitCanais = doc.splitTextToSize(canaisText, pageWidth - 28);
      doc.text(splitCanais, 14, currentY);

      // Footer
      doc.setDrawColor(203, 213, 225);
      doc.line(14, pageHeight - 16, pageWidth - 14, pageHeight - 16);
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text('Polícia Militar de Pernambuco • 14º Batalhão de Polícia Militar (BPM) • Campanha Dezembro Laranja 2026', 14, pageHeight - 10);
      doc.text('Prevenção ao Câncer de Pele • SBD', pageWidth - 14, pageHeight - 10, { align: 'right' });

      doc.save('PMPE_Guia_Dezembro_Laranja_SBD_Cancer_de_Pele.pdf');
    } catch (error) {
      console.error("Erro ao gerar PDF do Dezembro Laranja:", error);
    }
  };

  if (!isOpen) return null;

  const abcdeItems = [
    {
      letter: 'A',
      title: 'Assimetria',
      desc: 'Ao dividir a pinta imaginariamente ao meio, uma metade é diferente da outra em formato ou tamanho.',
      color: 'from-orange-500 to-amber-500'
    },
    {
      letter: 'B',
      title: 'Bordas Irregulares',
      desc: 'O contorno da mancha ou sinal apresenta bordas serrilhadas, mal definidas, borradas ou recortadas.',
      color: 'from-amber-500 to-orange-600'
    },
    {
      letter: 'C',
      title: 'Cor Variável',
      desc: 'A mesma lesão exibe múltiplas tonalidades: marrom claro, marrom escuro, preto, avermelhado, azulado ou branco.',
      color: 'from-orange-600 to-red-500'
    },
    {
      letter: 'D',
      title: 'Diâmetro > 6mm',
      desc: 'Sinais maiores que 6 milímetros (aproximadamente o diâmetro de uma borracha de lápis). Atenção: melanomas iniciais podem ser menores.',
      color: 'from-red-500 to-orange-600'
    },
    {
      letter: 'E',
      title: 'Evolução',
      desc: 'Qualquer mudança rápida de tamanho, forma, espessura ou cor, ou surgimento de coceira, crosta ou sangramento.',
      color: 'from-orange-700 to-amber-600'
    }
  ];

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-orange-200/70 dark:border-orange-900/50 rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 transition-colors">

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-950 via-orange-950 to-amber-950 text-white p-5 sm:p-6 relative border-b border-orange-500/30 shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 rounded-2xl flex items-center justify-center border border-orange-300/40 shadow-lg shadow-orange-500/30 p-2 shrink-0">
                <OrangeRibbonSVG className="w-full h-full" glow={true} />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-orange-500/30 text-orange-200 border border-orange-400/30 px-2 py-0.5 rounded-full">
                    Campanha Dezembro Laranja
                  </span>
                  <span className="text-[10px] font-bold text-amber-300/90 uppercase">
                    SBD • PMPE / 14º BPM
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Prevenção e Detecção Precoce do Câncer de Pele
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyMessage}
                className="p-2 sm:px-3 sm:py-2 bg-orange-600/40 hover:bg-orange-600/60 text-orange-100 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all border border-orange-400/30 cursor-pointer whitespace-nowrap"
                title="Copiar mensagem de conscientização para WhatsApp"
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Share2 size={16} />}
                <span className="hidden sm:inline">{copied ? 'Copiado!' : 'Compartilhar'}</span>
              </button>

              <button
                onClick={handleDownloadPDF}
                className="p-2 sm:px-3 sm:py-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-xl font-black text-xs flex items-center gap-1.5 transition-all shadow-md shadow-orange-500/20 cursor-pointer whitespace-nowrap"
                title="Baixar Guia Oficial em PDF"
              >
                <Download size={16} />
                <span className="hidden sm:inline">Baixar PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 bg-white/10 hover:bg-white/20 text-orange-200 hover:text-white rounded-xl transition-all cursor-pointer ml-1"
                title="Fechar"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Quick Tabs Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-4 pb-1 no-scrollbar text-xs">
            {[
              { id: 'geral', label: 'Visão Geral & SBD', icon: <Info size={13} /> },
              { id: 'abcde', label: 'Regra ABCDE & Sinais', icon: <Eye size={13} /> },
              { id: 'prevencao', label: 'Fotoproteção & Sol', icon: <Sun size={13} /> },
              { id: 'tipos', label: 'Tipos & Fatores de Risco', icon: <Stethoscope size={13} /> },
              { id: 'canais', label: 'Canais SBD, PMPE & SUS', icon: <Hospital size={13} /> },
              { id: 'direitos', label: 'Direitos & Legislação', icon: <ShieldCheck size={13} /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md shadow-orange-500/25 border border-orange-300/40'
                    : 'bg-white/5 hover:bg-white/10 text-orange-200 border border-transparent'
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

          {/* TAB 1: VISÃO GERAL */}
          {activeTab === 'geral' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Highlight Card */}
              <div className="p-5 sm:p-6 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-orange-950/40 dark:via-amber-950/30 dark:to-slate-900 rounded-3xl border border-orange-200 dark:border-orange-800/60 shadow-sm flex flex-col md:flex-row items-center gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-400 via-orange-500 to-orange-700 rounded-3xl flex items-center justify-center p-3 shrink-0 shadow-lg shadow-orange-500/20">
                  <OrangeRibbonSVG className="w-full h-full" glow={true} />
                </div>
                <div className="space-y-2 text-center md:text-left flex-1">
                  <span className="text-xs font-black uppercase text-orange-700 dark:text-orange-300 tracking-wider">
                    Sociedade Brasileira de Dermatologia (SBD)
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
                    A Campanha Nacional de Combate ao Câncer de Pele
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Criado em 2014 pela <strong>Sociedade Brasileira de Dermatologia (SBD)</strong>, o <strong>Dezembro Laranja</strong> marca a chegada do verão brasileiro para alertar sobre os riscos da exposição solar excessiva e sem proteção. Com diagnóstico precoce e hábitos simples de fotoproteção, é possível prevenir e curar a maioria absoluta dos casos.
                  </p>
                </div>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-100 dark:border-slate-700 shadow-sm text-center">
                  <div className="text-3xl font-black text-orange-600 dark:text-orange-400">~30%</div>
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase">Dos Tumores no Brasil</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">É o câncer mais frequente na população brasileira (INCA).</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-100 dark:border-slate-700 shadow-sm text-center">
                  <div className="text-3xl font-black text-amber-600 dark:text-amber-400">&gt;90%</div>
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase">Chance de Cura</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Quando diagnosticado e tratado logo nos primeiros sinais.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-100 dark:border-slate-700 shadow-sm text-center">
                  <div className="text-3xl font-black text-orange-700 dark:text-orange-300">+220 mil</div>
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase">Novos Casos / Ano</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">Estimativa anual de câncer de pele não melanoma no país.</p>
                </div>
              </div>

              {/* Police Patrol Relevance */}
              <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700/60 space-y-3">
                <h4 className="font-black text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldAlert size={18} className="text-orange-600 dark:text-orange-400" />
                  <span>Atenção Especial ao Policial Militar no Serviço Operacional</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Policiais militares em patrulhamento ostensivo a pé, motopatrulhamento, operações de trânsito ou abordagens diurnas ficam expostos continuamente à radiação ultravioleta (UVA e UVB), que tem <strong>efeito cumulativo ao longo da vida</strong>. O uso diário do protetor solar no rosto, orelhas, nuca e braços é um equipamento de proteção individual (EPI) indispensável para a tropa.
                </p>
              </div>

              <div className="p-4 bg-orange-500/10 dark:bg-orange-500/20 rounded-2xl border border-orange-500/30 flex items-start gap-3">
                <Sun size={20} className="text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-orange-950 dark:text-orange-100">
                  <strong>Dica SBD:</strong> Mantenha um frasco de filtro solar FPS 30+ na viatura ou mochila operacional para reaplicar durante o turno de serviço. A exposição no sol das 10h às 16h exige proteção reforçada.
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: REGRA DO ABCDE & SINAIS */}
          {activeTab === 'abcde' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Regra do ABCDE: Autoavaliação de Pintas e Sinais
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Clique nos itens abaixo caso você observe alguma dessas características em uma pinta ou mancha para checar a recomendação preventiva:
                </p>
              </div>

              <div className="space-y-3">
                {abcdeItems.map((item) => {
                  const isChecked = checkedAbcde.includes(item.letter);
                  return (
                    <button
                      type="button"
                      key={item.letter}
                      onClick={() => toggleAbcdeCheck(item.letter)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer ${
                        isChecked
                          ? 'bg-orange-50 dark:bg-orange-950/50 border-orange-400 dark:border-orange-500 shadow-md'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-700'
                      }`}
                    >
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} text-white font-black text-xl flex items-center justify-center shrink-0 shadow-sm`}>
                        {item.letter}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-black text-sm sm:text-base text-slate-900 dark:text-slate-100">
                            {item.title}
                          </h4>
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                            isChecked
                              ? 'bg-orange-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                          }`}>
                            {isChecked ? 'Sinal Observado' : 'Marcar se notar'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {checkedAbcde.length > 0 && (
                <div className="p-4 bg-amber-500/15 dark:bg-amber-500/20 border border-amber-500/40 rounded-2xl flex items-start gap-3 animate-in fade-in duration-200">
                  <AlertCircle size={20} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                    <strong className="text-amber-800 dark:text-amber-300 block mb-0.5">
                      Recomendação Dermatológica ({checkedAbcde.length} {checkedAbcde.length === 1 ? 'critério marcado' : 'critérios marcados'}):
                    </strong>
                    Mesmo que apenas <strong>um</strong> dos critérios do ABCDE esteja presente, recomenda-se agendar uma avaliação com um médico dermatologista para exame dermatoscópico detalhado. A avaliação precoce garante tratamento rápido e eficaz.
                  </div>
                </div>
              )}

              {/* Non-melanoma signs */}
              <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-2.5">
                <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <AlertCircle size={17} className="text-orange-600 dark:text-orange-400" />
                  <span>Outros Sinais de Alerta (Câncer Não Melanoma)</span>
                </h4>
                <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Ferida na pele que <strong>não cicatriza após 4 semanas</strong> (pode sangrar facilmente e formar casca repetidamente).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Lesão elevada avermelhada, brilhante ou perolada, especialmente no rosto, nariz, orelhas ou pescoço.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Mancha áspera, descamativa ou endurecida que causa coceira, ardor ou sensibilidade ao toque.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 3: FOTOPROTEÇÃO & HÁBITOS */}
          {activeTab === 'prevencao' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Guia Prático de Fotoproteção SBD
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  A prevenção começa pela combinação inteligente de filtro solar, barreiras físicas e cuidado nos horários de maior radiação.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-orange-200/70 dark:border-slate-700 shadow-sm space-y-2">
                  <h4 className="font-bold text-sm text-orange-600 dark:text-orange-400 flex items-center gap-2">
                    <Sun size={16} /> Filtro Solar FPS 30 ou Superior
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Aplique protetor solar de amplo espectro (UVA + UVB) com FPS 30 ou mais <strong>15 a 30 minutos antes</strong> da exposição. Reaplique a cada 2 horas ou após transpiração excessiva e contato com água. Não esqueça lábios (protetor labial com FPS), orelhas e dorso das mãos.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-orange-200/70 dark:border-slate-700 shadow-sm space-y-2">
                  <h4 className="font-bold text-sm text-amber-600 dark:text-amber-400 flex items-center gap-2">
                    <Clock size={16} /> Horário Crítico (10h às 16h)
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Evite exposição solar direta e prolongada entre <strong>10h e 16h</strong>, período em que os raios UVB (principais causadores de queimaduras solares e danos diretos ao DNA celular) atingem o pico máximo. Prefira áreas sombreadas sempre que possível.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-orange-200/70 dark:border-slate-700 shadow-sm space-y-2">
                  <h4 className="font-bold text-sm text-orange-700 dark:text-orange-300 flex items-center gap-2">
                    <Umbrella size={16} /> Barreiras Físicas & Vestuário UV
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Use chapéus ou bonés de aba larga para proteger face, orelhas e nuca, óculos escuros com certificação UV400, e camisetas/manguitos com tecido de proteção solar <strong>FPU 50+</strong> — especialmente recomendados durante serviço diurno em áreas abertas.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-orange-200/70 dark:border-slate-700 shadow-sm space-y-2">
                  <h4 className="font-bold text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <HeartPulse size={16} /> Dias Nublados & Reflexão Solar
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Até <strong>80% da radiação UV</strong> atravessa nuvens finas! Além disso, superfícies como asfalto claro, concreto, areia e água refletem os raios solares aumentando a exposição. Use proteção solar diariamente, faça chuva ou faça sol, e mantenha boa hidratação.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TIPOS & FATORES DE RISCO */}
          {activeTab === 'tipos' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Principais Tipos de Câncer de Pele & Grupos de Risco
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Conhecer a diferença entre os tipos ajuda a entender por que toda mancha persistente merece atenção.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-orange-200 dark:border-slate-700 shadow-sm space-y-2">
                  <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400">Mais Frequente (~70%)</span>
                  <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">Carcinoma Basocelular (CBC)</h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Surge com mais frequência em áreas expostas ao sol (rosto, orelhas, pescoço e ombros). Cresce lentamente, raramente gera metástase, mas precisa de remoção cirúrgica precoce para não destruir tecidos locais.
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-amber-200 dark:border-slate-700 shadow-sm space-y-2">
                  <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400">2º Mais Comum (~20%)</span>
                  <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">Carcinoma Espinocelular (CEC)</h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Manifesta-se frequentemente como ferida ou verruga áspera que não cicatriza e sangra com facilidade, inclusive nos lábios e orelhas. Pode avançar se não tratado rapidamente.
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-red-200 dark:border-slate-700 shadow-sm space-y-2">
                  <span className="text-[10px] font-black uppercase text-red-600 dark:text-red-400">Mais Grave (~3% a 5%)</span>
                  <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">Melanoma Cutâneo</h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Tem origem nos melanócitos (células que dão cor à pele) e pode surgir de uma pinta pré-existente ou de pele normal. Tem maior risco de metástase, mas quando tratado cedo apresenta índice de cura superior a 90%.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-orange-50 dark:bg-orange-950/30 rounded-3xl border border-orange-200 dark:border-orange-800/60 space-y-2.5 text-xs">
                <h4 className="font-black text-sm text-orange-900 dark:text-orange-200 flex items-center gap-2">
                  <Activity size={17} className="text-orange-600 dark:text-orange-400" />
                  <span>Principais Fatores de Risco</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Pele clara, olhos claros, cabelos ruivos/loiros ou sardas;</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Histórico familiar ou pessoal de câncer de pele;</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Exposição profissional prolongada ao sol sem proteção;</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Queimaduras solares graves na infância ou adolescência;</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Presença de múltiplas pintas pelo corpo (&gt; 50 sinais);</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>Atenção: Peles negras também desenvolvem câncer de pele (ex.: palmas das mãos, plantas dos pés e unhas).</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CANAIS SBD, PMPE & SUS */}
          {activeTab === 'canais' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Onde Buscar Atendimento Dermatológico
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Rede de suporte oficial para policiais militares, dependentes e cidadãos em todo o país.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-5 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-slate-800 dark:to-slate-800/80 rounded-3xl border border-orange-200 dark:border-slate-700 shadow-sm space-y-3">
                  <div className="flex items-center gap-2">
                    <Hospital className="text-orange-600 dark:text-orange-400" size={20} />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">
                      Centro Médico Hospitalar da PMPE (CMH)
                    </h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Ambulatório de Dermatologia e Clínica Médica no CMH (Derby, Recife) e rede credenciada SISMEPE para avaliação de lesões suspeitas, biópsias e acompanhamento do efetivo militar e dependentes.
                  </p>
                  <div className="pt-2 border-t border-orange-200 dark:border-slate-700 flex flex-col gap-1 text-[11px] font-bold text-orange-700 dark:text-orange-300">
                    <span>• Agendamento pelo Sistema SISMEPE</span>
                    <span>• Avaliação Dermatológica Preventiva</span>
                  </div>
                </div>

                <div className="p-5 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-slate-800 dark:to-slate-800/80 rounded-3xl border border-orange-200 dark:border-slate-700 shadow-sm space-y-3">
                  <div className="flex items-center gap-2">
                    <Award className="text-amber-600 dark:text-amber-400" size={20} />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">
                      Sociedade Brasileira de Dermatologia (SBD)
                    </h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Promove anualmente mutirões gratuitos de atendimento e rastreamento do câncer de pele em postos credenciados por todo o Brasil durante o Dezembro Laranja, além de materiais educativos em <strong>sbd.org.br</strong>.
                  </p>
                  <div className="pt-2 border-t border-orange-200 dark:border-slate-700 flex flex-col gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    <span>• Busca de dermatologistas titulados</span>
                    <span>• Campanha Nacional Dezembro Laranja</span>
                  </div>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                  <div className="flex items-center gap-2">
                    <Phone className="text-emerald-600 dark:text-emerald-400" size={20} />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">
                      Disque Saúde 136 (Rede SUS)
                    </h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Atendimento gratuito em todo o Brasil para informações sobre Unidades Básicas de Saúde (UBS) e encaminhamento para dermatologia especializada na rede pública.
                  </p>
                </div>

                <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="text-orange-600 dark:text-orange-400" size={20} />
                    <h4 className="font-black text-sm text-slate-900 dark:text-slate-100">
                      Diretoria de Saúde (DS) & DAS PMPE
                    </h4>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Apoio social, orientações para tratamento de saúde, inspeções e ações preventivas voltadas ao bem-estar físico dos policiais militares e familiares.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: DIREITOS & LEGISLAÇÃO */}
          {activeTab === 'direitos' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">
                  Direitos do Paciente com Neoplasia Maligna
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Garantias asseguradas pela legislação brasileira ao paciente diagnosticado com câncer.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400">Lei nº 12.732/2012</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100">Lei dos 60 Dias</h5>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Assegura ao paciente com neoplasia maligna o direito de iniciar o tratamento pelo SUS em até 60 dias a partir da assinatura do laudo diagnóstico.
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400">Lei nº 13.896/2019</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100">Lei dos 30 Dias para Diagnóstico</h5>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Determina o prazo máximo de 30 dias para realização dos exames diagnósticos necessários (como biópsias) no SUS diante de suspeita de câncer.
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400">FGTS & PIS/PASEP</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100">Saque Integral dos Saldos</h5>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    O trabalhador diagnosticado com câncer (ou com dependente em tratamento) tem direito ao saque integral das contas vinculadas do FGTS e PIS/PASEP.
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-orange-700 dark:text-orange-300">Tributário</span>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100">Isenção de Imposto de Renda</h5>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Aposentados, pensionistas e militares da reserva ou reforma com neoplasia maligna possuem direito à isenção de IRPF sobre seus proventos.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <OrangeRibbonSVG className="w-5 h-5 shrink-0" />
            <span className="font-medium hidden sm:inline">Dezembro Laranja • Sociedade Brasileira de Dermatologia (SBD)</span>
            <span className="font-medium sm:hidden">Dezembro Laranja • SBD</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
          >
            Fechar Guia
          </button>
        </div>
      </div>
    </div>
  );
};
