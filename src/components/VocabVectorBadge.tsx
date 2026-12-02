import React from 'react';
import { VocabCategoryId, VocabEntry } from '../data/vocabBank';

type MotifKey =
  | 'flight'
  | 'hotel'
  | 'food'
  | 'money'
  | 'tech'
  | 'medical'
  | 'time'
  | 'doc'
  | 'chat'
  | 'nature'
  | 'transit'
  | 'people'
  | 'chart'
  | 'bag'
  | 'home'
  | 'sound'
  | 'idea'
  | 'heart'
  | 'lock'
  | 'camera'
  | 'book'
  | 'roots';

interface MotifStyle {
  bg: string;
  border: string;
  accent: string;
  secondary: string;
}

const CATEGORY_STYLE: Record<VocabCategoryId, MotifStyle> = {
  roots: {
    bg: 'rgba(45, 212, 191, 0.14)',
    border: 'rgba(45, 212, 191, 0.42)',
    accent: '#2dd4bf',
    secondary: '#fde047',
  },
  daily: {
    bg: 'rgba(251, 191, 36, 0.14)',
    border: 'rgba(251, 191, 36, 0.42)',
    accent: '#fbbf24',
    secondary: '#fb923c',
  },
  business: {
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.42)',
    accent: '#38bdf8',
    secondary: '#93c5fd',
  },
  travel: {
    bg: 'rgba(251, 113, 133, 0.14)',
    border: 'rgba(251, 113, 133, 0.42)',
    accent: '#fb7185',
    secondary: '#fda4af',
  },
  tech: {
    bg: 'rgba(167, 139, 250, 0.14)',
    border: 'rgba(167, 139, 250, 0.42)',
    accent: '#a78bfa',
    secondary: '#38bdf8',
  },
};

const MOTIF_RULES: { motif: MotifKey; regex: RegExp }[] = [
  { motif: 'flight', regex: /(airport|flight|fly|plane|boarding|passport|luggage|baggage|airline|gate|ticket|飛|航|機|護照|行李|登機)/i },
  { motif: 'hotel', regex: /(hotel|room|stay|check-in|lobby|bed|inn|resort|reservation|旅|飯|房|住|訂)/i },
  { motif: 'food', regex: /(coffee|cafe|food|eat|meal|dinner|lunch|breakfast|drink|tea|bread|fruit|cook|restaurant|menu|美味|吃|喝|餐|食|咖啡|菜|茶)/i },
  { motif: 'money', regex: /(money|pay|price|cost|budget|profit|revenue|salary|bank|tax|invest|fund|invoice|bill|cash|coin|元|錢|費|價|薪|帳|稅|財|投資|預算)/i },
  { motif: 'medical', regex: /(health|doctor|medicine|pill|hospital|pain|sick|symptom|clinic|therapy|vitamin|mask|醫|藥|病|健|痛|診)/i },
  { motif: 'tech', regex: /(software|code|data|ai|server|cloud|network|digital|app|cyber|algorithm|bug|device|chip|api|程式|軟體|數據|雲端|網路|晶片|系統|數位)/i },
  { motif: 'security', regex: /(lock|safe|protect|guard|privacy|password|auth|encrypt|prevent|安全|鎖|保|防|密)/i } as never,
  { motif: 'lock', regex: /(lock|safe|protect|guard|privacy|password|auth|encrypt|prevent|安全|鎖|保|防|密)/i },
  { motif: 'chart', regex: /(growth|increase|trend|metric|target|goal|strategy|market|sales|analyze|kpi|報表|成長|市場|行銷|分析|目標|策略)/i },
  { motif: 'doc', regex: /(contract|report|document|agreement|file|policy|form|write|sign|script|note|合約|報告|文件|政策|簽|寫|書)/i },
  { motif: 'chat', regex: /(speak|say|talk|call|ask|answer|discuss|meeting|negotiate|present|feedback|message|mail|說|談|會議|討論|問|回覆|訊|通知)/i },
  { motif: 'sound', regex: /(music|audio|sound|listen|voice|hear|song|volume|aud|音|聽|聲|歌|朗讀)/i },
  { motif: 'time', regex: /(time|day|hour|minute|schedule|deadline|delay|wait|early|late|often|quick|時|日|點|期限|遲|早|排程|等待)/i },
  { motif: 'transit', regex: /(train|bus|car|taxi|station|subway|drive|road|map|turn|direction|way|車|站|路|地圖|導航|搭|走)/i },
  { motif: 'nature', regex: /(water|sun|rain|tree|green|earth|plant|energy|climate|air|sea|mountain|水|太陽|雨|樹|綠|環|自然|氣候|海)/i },
  { motif: 'bag', regex: /(shop|buy|store|sell|order|package|deliver|ship|goods|brand|買|賣|店|商|訂購|寄|包裹)/i },
  { motif: 'people', regex: /(team|colleague|client|customer|friend|family|boss|staff|manager|partner|團隊|同事|客|人|家|經理|夥伴)/i },
  { motif: 'heart', regex: /(love|happy|glad|feel|emotion|kind|care|enjoy|smile|proud|calm|愛|開心|感|情緒|愉|心)/i },
  { motif: 'camera', regex: /(photo|video|watch|look|see|view|screen|display|focus|image|看|視|影|圖|畫面)/i },
  { motif: 'idea', regex: /(idea|think|learn|smart|solve|create|invent|design|know|plan|想|學|創意|設計|解決|點子)/i },
  { motif: 'home', regex: /(home|house|kitchen|clean|wash|door|window|desk|chair|家|屋|打掃|門|桌|洗)/i },
  { motif: 'book', regex: /(read|book|study|exam|test|word|language|skill|讀|書|考|字|學|語)/i },
];

function pickMotif(entry: VocabEntry): MotifKey {
  if (entry.rootTag && entry.category === 'roots') return 'roots';
  const haystack = `${entry.word} ${entry.meaningZh} ${entry.rootTag ?? ''}`;
  for (const rule of MOTIF_RULES) {
    if (rule.motif === ('security' as MotifKey)) continue;
    if (rule.regex.test(haystack)) return rule.motif;
  }
  if (entry.category === 'roots') return 'roots';
  if (entry.category === 'travel') return 'flight';
  if (entry.category === 'business') return 'chart';
  if (entry.category === 'tech') return 'tech';
  return 'home';
}

const renderMotifSvg = (motif: MotifKey, accent: string, secondary: string) => {
  switch (motif) {
    case 'flight':
      return (
        <>
          <path d="M10 26 L34 14 L29 24 L36 30 L26 28 L18 35 L19 26 Z" fill={accent} />
          <path d="M9 36 H39" stroke={secondary} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 4" />
        </>
      );
    case 'hotel':
      return (
        <>
          <rect x="11" y="10" width="26" height="28" rx="4" fill="none" stroke={accent} strokeWidth="2.5" />
          <rect x="16" y="15" width="6" height="5" rx="1" fill={secondary} />
          <rect x="26" y="15" width="6" height="5" rx="1" fill={secondary} />
          <rect x="20" y="28" width="8" height="10" rx="1.5" fill={accent} />
        </>
      );
    case 'food':
      return (
        <>
          <path d="M13 20 H31 V30 C31 34 27 37 22 37 C17 37 13 34 13 30 Z" fill={accent} />
          <path d="M31 22 H34 C36 22 37 24 37 26 C37 28 36 30 34 30 H31" fill="none" stroke={accent} strokeWidth="2.5" />
          <path d="M18 14 Q20 11 18 9 M25 14 Q27 11 25 9" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </>
      );
    case 'money':
      return (
        <>
          <circle cx="24" cy="24" r="13" fill={accent} opacity="0.25" stroke={accent} strokeWidth="2.5" />
          <circle cx="24" cy="24" r="7" fill={secondary} opacity="0.9" />
          <text x="24" y="28" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">$</text>
        </>
      );
    case 'medical':
      return (
        <>
          <rect x="11" y="14" width="26" height="22" rx="5" fill={accent} opacity="0.25" stroke={accent} strokeWidth="2.4" />
          <rect x="21.5" y="19" width="5" height="12" rx="1.5" fill={secondary} />
          <rect x="18" y="22.5" width="12" height="5" rx="1.5" fill={secondary} />
        </>
      );
    case 'tech':
      return (
        <>
          <rect x="14" y="14" width="20" height="20" rx="4" fill={accent} opacity="0.28" stroke={accent} strokeWidth="2.4" />
          <rect x="19" y="19" width="10" height="10" rx="2" fill={secondary} />
          <path d="M20 10 V14 M28 10 V14 M20 34 V38 M28 34 V38 M10 20 H14 M10 28 H14 M34 20 H38 M34 28 H38" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'lock':
      return (
        <>
          <path d="M17 21 V17 C17 13 20 10 24 10 C28 10 31 13 31 17 V21" fill="none" stroke={secondary} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="14" y="21" width="20" height="16" rx="4" fill={accent} />
          <circle cx="24" cy="29" r="2.5" fill="#0f172a" />
        </>
      );
    case 'chart':
      return (
        <>
          <rect x="12" y="26" width="5" height="10" rx="1.5" fill={secondary} />
          <rect x="21" y="20" width="5" height="16" rx="1.5" fill={accent} />
          <rect x="30" y="14" width="5" height="22" rx="1.5" fill={secondary} />
          <path d="M12 20 L21 15 L34 10" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'doc':
      return (
        <>
          <rect x="13" y="10" width="22" height="28" rx="3.5" fill={accent} opacity="0.24" stroke={accent} strokeWidth="2.4" />
          <path d="M18 18 H30 M18 24 H30 M18 30 H25" stroke={secondary} strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    case 'chat':
      return (
        <>
          <path d="M11 14 C11 11.8 12.8 10 15 10 H33 C35.2 10 37 11.8 37 14 V27 C37 29.2 35.2 31 33 31 H21 L14 37 V31 H15 C12.8 31 11 29.2 11 27 Z" fill={accent} opacity="0.28" stroke={accent} strokeWidth="2.3" />
          <circle cx="19" cy="21" r="2.2" fill={secondary} />
          <circle cx="24" cy="21" r="2.2" fill={secondary} />
          <circle cx="29" cy="21" r="2.2" fill={secondary} />
        </>
      );
    case 'sound':
      return (
        <>
          <path d="M14 25 A10 10 0 0 1 34 25" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <rect x="11" y="24" width="6" height="11" rx="3" fill={secondary} />
          <rect x="31" y="24" width="6" height="11" rx="3" fill={secondary} />
        </>
      );
    case 'time':
      return (
        <>
          <circle cx="24" cy="24" r="13" fill="none" stroke={accent} strokeWidth="2.6" />
          <path d="M24 16 V24 L30 27" fill="none" stroke={secondary} strokeWidth="2.6" strokeLinecap="round" />
        </>
      );
    case 'transit':
      return (
        <>
          <rect x="13" y="12" width="22" height="20" rx="5" fill={accent} opacity="0.28" stroke={accent} strokeWidth="2.4" />
          <rect x="17" y="16" width="14" height="7" rx="2" fill={secondary} />
          <circle cx="18" cy="28" r="2" fill="#f8fafc" />
          <circle cx="30" cy="28" r="2" fill="#f8fafc" />
          <path d="M16 34 L13 38 M32 34 L35 38" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'nature':
      return (
        <>
          <path d="M14 32 C14 18 24 11 35 12 C34 24 27 33 14 32 Z" fill={accent} />
          <path d="M13 35 Q22 26 30 18" fill="none" stroke={secondary} strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case 'bag':
      return (
        <>
          <path d="M18 18 V15 C18 11.7 20.7 9 24 9 C27.3 9 30 11.7 30 15 V18" fill="none" stroke={secondary} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="13" y="18" width="22" height="19" rx="4" fill={accent} opacity="0.9" />
          <circle cx="24" cy="27" r="3" fill="#0f172a" />
        </>
      );
    case 'people':
      return (
        <>
          <circle cx="20" cy="18" r="4.5" fill={accent} />
          <path d="M12 34 C12 28.5 15.5 25 20 25 C24.5 25 28 28.5 28 34" fill={accent} />
          <circle cx="31" cy="19" r="3.5" fill={secondary} />
          <path d="M27 34 C27 30 29 27 32 27 C35 27 37 30 37 34" fill={secondary} opacity="0.85" />
        </>
      );
    case 'heart':
      return (
        <path
          d="M24 36 C24 36 11 28 11 19.5 C11 15 14.5 12 18.5 12 C21.2 12 23 13.6 24 15.4 C25 13.6 26.8 12 29.5 12 C33.5 12 37 15 37 19.5 C37 28 24 36 24 36 Z"
          fill={accent}
          stroke={secondary}
          strokeWidth="2"
        />
      );
    case 'camera':
      return (
        <>
          <path d="M9 24 C13 16 19 13 24 13 C29 13 35 16 39 24 C35 32 29 35 24 35 C19 35 13 32 9 24 Z" fill={accent} opacity="0.25" stroke={accent} strokeWidth="2.4" />
          <circle cx="24" cy="24" r="5" fill={secondary} />
        </>
      );
    case 'idea':
      return (
        <>
          <circle cx="24" cy="21" r="9" fill={secondary} opacity="0.9" />
          <rect x="20" y="30" width="8" height="5" rx="2" fill={accent} />
          <path d="M24 7 V10 M11 20 H8 M40 20 H37 M14 11 L16 13 M34 11 L32 13" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'home':
      return (
        <>
          <polygon points="24,10 10,22 38,22" fill={secondary} />
          <rect x="14" y="22" width="20" height="15" rx="2" fill={accent} />
          <rect x="21" y="27" width="6" height="10" rx="1" fill="#0f172a" />
        </>
      );
    case 'book':
      return (
        <>
          <path d="M12 13 H22 C23.5 13 24 14 24 15.5 V35 C24 34 22 33 19 33 H12 Z" fill={accent} />
          <path d="M36 13 H26 C24.5 13 24 14 24 15.5 V35 C24 34 26 33 29 33 H36 Z" fill={secondary} opacity="0.88" />
        </>
      );
    case 'roots':
    default:
      return (
        <>
          <rect x="11" y="14" width="12" height="12" rx="3.5" fill={accent} />
          <rect x="25" y="14" width="12" height="12" rx="3.5" fill={secondary} />
          <rect x="18" y="27" width="12" height="10" rx="3" fill={accent} opacity="0.7" />
        </>
      );
  }
};

export const VocabVectorBadge: React.FC<{ entry: VocabEntry }> = ({ entry }) => {
  const palette = CATEGORY_STYLE[entry.category];
  const motif = pickMotif(entry);

  return (
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 14,
        background: palette.bg,
        border: `1.5px solid ${palette.border}`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <svg width={44} height={44} viewBox="0 0 48 48">
        {renderMotifSvg(motif, palette.accent, palette.secondary)}
      </svg>
    </div>
  );
};
