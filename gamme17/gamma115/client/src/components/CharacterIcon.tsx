interface CharacterIconProps {
  cardName: string;
  size?: number;
}

export function CharacterIcon({ cardName, size = 56 }: CharacterIconProps) {
  const icons: { [key: string]: JSX.Element } = {
    'Baba Yaga': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M32 8 L20 20 L20 35 L44 35 L44 20 Z" fill="#8B7355" stroke="#5D4E37" strokeWidth="2"/>
        <circle cx="32" cy="16" r="8" fill="#FFD700" stroke="#DAA520" strokeWidth="2"/>
        <path d="M24 16 L22 10 M40 16 L42 10" stroke="#DAA520" strokeWidth="2"/>
        <circle cx="28" cy="50" r="3" fill="#CD853F"/>
        <circle cx="36" cy="50" r="3" fill="#CD853F"/>
      </svg>
    ),
    'Leshy': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M32 56 L32 30" stroke="#8B4513" strokeWidth="4"/>
        <circle cx="32" cy="24" r="8" fill="#6B8E6B" stroke="#2F4F2F" strokeWidth="2"/>
        <path d="M24 24 L18 18 M40 24 L46 18 M28 16 L22 8 M36 16 L42 8" stroke="#2F4F2F" strokeWidth="2"/>
        <circle cx="28" cy="22" r="2" fill="#FFD700"/>
        <circle cx="36" cy="22" r="2" fill="#FFD700"/>
      </svg>
    ),
    'Domovoi': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M32 10 L48 26 L48 54 L16 54 L16 26 Z" fill="#8B4513" stroke="#5D4E37" strokeWidth="2"/>
        <rect x="26" y="36" width="12" height="18" fill="#654321" stroke="#3E2723" strokeWidth="2"/>
        <rect x="20" y="30" width="8" height="8" fill="#87CEEB" stroke="#4682B4" strokeWidth="1.5"/>
        <rect x="36" y="30" width="8" height="8" fill="#87CEEB" stroke="#4682B4" strokeWidth="1.5"/>
        <path d="M12 26 L32 8 L52 26" stroke="#5D4E37" strokeWidth="2" fill="none"/>
      </svg>
    ),
    'Firebird': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <ellipse cx="32" cy="32" rx="12" ry="16" fill="#FF6B6B" stroke="#DC143C" strokeWidth="2"/>
        <circle cx="28" cy="28" r="2" fill="#FFD700"/>
        <circle cx="36" cy="28" r="2" fill="#FFD700"/>
        <path d="M32 36 L28 38 L32 40" fill="#FF4500" stroke="#DC143C" strokeWidth="1.5"/>
        <path d="M20 20 L16 12 M44 20 L48 12 M32 16 L32 8" stroke="#FF4500" strokeWidth="2.5"/>
        <path d="M38 42 L44 48 M26 42 L20 48 M32 45 L32 52" stroke="#FF4500" strokeWidth="2.5"/>
      </svg>
    ),
    'Rusalka': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="24" r="10" fill="#87CEEB" stroke="#4682B4" strokeWidth="2"/>
        <path d="M20 22 L16 16 M32 18 L32 12 M44 22 L48 16" stroke="#4682B4" strokeWidth="2"/>
        <circle cx="28" cy="24" r="2" fill="#2E8B57"/>
        <circle cx="36" cy="24" r="2" fill="#2E8B57"/>
        <path d="M26 36 L22 50 M32 36 L32 52 M38 36 L42 50" stroke="#4682B4" strokeWidth="2.5"/>
        <path d="M18 48 Q22 52 26 50 M32 52 Q36 56 40 52 M42 50 Q46 52 48 48" stroke="#4682B4" strokeWidth="2" fill="none"/>
      </svg>
    ),
    'Vodyanoy': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="28" r="12" fill="#4A90A4" stroke="#2F5F6F" strokeWidth="2"/>
        <circle cx="28" cy="26" r="2" fill="#87CEEB"/>
        <circle cx="36" cy="26" r="2" fill="#87CEEB"/>
        <path d="M32 32 Q28 34 26 32" stroke="#2F5F6F" strokeWidth="2" fill="none"/>
        <path d="M8 48 Q12 44 16 48 Q20 52 24 48 Q28 44 32 48 Q36 52 40 48 Q44 44 48 48 Q52 52 56 48" stroke="#4682B4" strokeWidth="2.5" fill="none"/>
        <path d="M12 40 Q16 36 20 40 Q24 44 28 40 Q32 36 36 40 Q40 44 44 40 Q48 36 52 40" stroke="#4682B4" strokeWidth="2" fill="none"/>
      </svg>
    ),
    'Odin': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="28" r="10" fill="#DAA520" stroke="#B8860B" strokeWidth="2"/>
        <circle cx="32" cy="26" r="3" fill="#DC143C"/>
        <path d="M28 16 L32 8 L36 16" fill="#DAA520" stroke="#B8860B" strokeWidth="2"/>
        <path d="M32 38 L32 54" stroke="#8B4513" strokeWidth="3"/>
        <path d="M20 46 L44 46" stroke="#8B7355" strokeWidth="2.5"/>
        <path d="M32 50 L28 54 M32 50 L36 54" stroke="#8B4513" strokeWidth="2"/>
      </svg>
    ),
    'Thor': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect x="28" y="40" width="8" height="16" rx="2" fill="#8B4513" stroke="#5D4E37" strokeWidth="2"/>
        <rect x="20" y="28" width="24" height="12" rx="2" fill="#A9A9A9" stroke="#696969" strokeWidth="2"/>
        <path d="M18 32 L46 32" stroke="#FFD700" strokeWidth="2"/>
        <path d="M30 18 L34 18 L36 28 L28 28 Z" fill="#FFD700" stroke="#DAA520" strokeWidth="2"/>
        <path d="M28 12 L32 6 L36 12" stroke="#87CEEB" strokeWidth="3"/>
      </svg>
    ),
    'Valkyrie': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M32 12 L38 28 L44 28 L32 40 L36 54 L32 48 L28 54 L32 40 L20 28 L26 28 Z" fill="#C0C0C0" stroke="#808080" strokeWidth="2"/>
        <circle cx="32" cy="20" r="6" fill="#FFD700" stroke="#DAA520" strokeWidth="2"/>
        <path d="M26 18 L24 12 M38 18 L40 12" stroke="#DAA520" strokeWidth="2"/>
      </svg>
    ),
    'Fenrir': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <ellipse cx="32" cy="32" rx="14" ry="12" fill="#696969" stroke="#2F4F4F" strokeWidth="2"/>
        <path d="M22 20 L18 12 M42 20 L46 12" fill="#696969" stroke="#2F4F4F" strokeWidth="2"/>
        <circle cx="26" cy="30" r="3" fill="#DC143C"/>
        <circle cx="38" cy="30" r="3" fill="#DC143C"/>
        <path d="M26 38 L28 42 L32 40 L36 42 L38 38" fill="#2F4F4F" stroke="#000" strokeWidth="2"/>
        <path d="M24 42 L20 46 M40 42 L44 46" stroke="#2F4F4F" strokeWidth="2"/>
      </svg>
    ),
    'Draugr': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="28" r="12" fill="#E8E8E8" stroke="#A9A9A9" strokeWidth="2"/>
        <circle cx="26" cy="26" r="3" fill="#000"/>
        <circle cx="38" cy="26" r="3" fill="#000"/>
        <path d="M28 34 L30 36 L34 36 L36 34" stroke="#000" strokeWidth="2" fill="none"/>
        <path d="M22 36 L20 40 M42 36 L44 40" stroke="#A9A9A9" strokeWidth="2"/>
        <path d="M28 40 L28 48 M32 40 L32 50 M36 40 L36 48" stroke="#A9A9A9" strokeWidth="2"/>
      </svg>
    ),
    'Frost Giant': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M32 8 L38 20 L50 20 L40 28 L44 40 L32 32 L20 40 L24 28 L14 20 L26 20 Z" fill="#87CEEB" stroke="#4682B4" strokeWidth="2"/>
        <circle cx="32" cy="32" r="8" fill="#B0E0E6" stroke="#4682B4" strokeWidth="2"/>
        <path d="M28 28 L24 24 M36 28 L40 24 M28 36 L24 40 M36 36 L40 40" stroke="#4682B4" strokeWidth="2"/>
      </svg>
    ),
    'Zmey Gorynych': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M32 48 Q20 40 16 30 Q20 20 28 18 L32 24 L36 18 Q44 20 48 30 Q44 40 32 48 Z" fill="#228B22" stroke="#006400" strokeWidth="2"/>
        <circle cx="24" cy="24" r="4" fill="#DC143C" stroke="#8B0000" strokeWidth="1.5"/>
        <circle cx="40" cy="24" r="4" fill="#DC143C" stroke="#8B0000" strokeWidth="1.5"/>
        <path d="M28 12 L24 8 M32 10 L32 6 M36 12 L40 8" stroke="#8B0000" strokeWidth="2"/>
        <path d="M32 34 L28 38 L32 36 L36 38 Z" fill="#FF4500" stroke="#DC143C" strokeWidth="1.5"/>
      </svg>
    ),
    'Kikimora': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <ellipse cx="32" cy="30" rx="10" ry="12" fill="#8B7355" stroke="#5D4E37" strokeWidth="2"/>
        <circle cx="28" cy="28" r="2" fill="#000"/>
        <circle cx="36" cy="28" r="2" fill="#000"/>
        <path d="M30 34 Q32 36 34 34" stroke="#5D4E37" strokeWidth="2" fill="none"/>
        <path d="M22 26 L16 22 M42 26 L48 22" stroke="#5D4E37" strokeWidth="2"/>
        <ellipse cx="26" cy="48" rx="4" ry="6" fill="#DAA520" stroke="#B8860B" strokeWidth="1.5"/>
        <ellipse cx="38" cy="48" rx="4" ry="6" fill="#DAA520" stroke="#B8860B" strokeWidth="1.5"/>
      </svg>
    ),
    'Loki': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M20 20 Q18 28 20 36 L28 40 L28 32 Q32 28 36 32 L36 40 L44 36 Q46 28 44 20 Z" fill="#9370DB" stroke="#6A5ACD" strokeWidth="2"/>
        <ellipse cx="26" cy="26" rx="3" ry="4" fill="#000"/>
        <ellipse cx="38" cy="26" rx="3" ry="4" fill="#000"/>
        <path d="M28 32 Q32 34 36 32" stroke="#6A5ACD" strokeWidth="2" fill="none"/>
        <path d="M16 18 L20 14 M48 18 L44 14" stroke="#9370DB" strokeWidth="2"/>
      </svg>
    ),
    'Berserker': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M28 44 L24 56 M36 44 L40 56" stroke="#8B4513" strokeWidth="3"/>
        <rect x="20" y="24" width="24" height="20" rx="2" fill="#DC143C" stroke="#8B0000" strokeWidth="2"/>
        <path d="M26 28 L28 32 L26 36 M38 28 L36 32 L38 36" stroke="#FFD700" strokeWidth="2"/>
        <path d="M30 16 L34 16 L36 24 L28 24 Z" fill="#8B4513" stroke="#5D4E37" strokeWidth="2"/>
      </svg>
    ),
    'Bannik': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M16 40 Q20 36 24 40 Q28 44 32 40 Q36 36 40 40 Q44 44 48 40" stroke="#87CEEB" strokeWidth="2.5" fill="none" opacity="0.7"/>
        <path d="M18 32 Q22 28 26 32 Q30 36 34 32 Q38 28 42 32 Q46 36 50 32" stroke="#B0E0E6" strokeWidth="2.5" fill="none" opacity="0.6"/>
        <path d="M20 24 Q24 20 28 24 Q32 28 36 24 Q40 20 44 24 Q48 28 52 24" stroke="#ADD8E6" strokeWidth="2.5" fill="none" opacity="0.5"/>
        <circle cx="32" cy="36" r="6" fill="#E0FFFF" stroke="#87CEEB" strokeWidth="2" opacity="0.8"/>
      </svg>
    ),
    'Troll': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <path d="M20 40 L16 50 L20 56 L28 54 L32 48 L36 54 L44 56 L48 50 L44 40 L42 32 L38 28 L26 28 L22 32 Z" fill="#708090" stroke="#2F4F4F" strokeWidth="2"/>
        <circle cx="26" cy="36" r="3" fill="#FFD700"/>
        <circle cx="38" cy="36" r="3" fill="#FFD700"/>
        <path d="M30 44 Q32 46 34 44" stroke="#2F4F4F" strokeWidth="2" fill="none"/>
        <path d="M22 26 L18 20 M42 26 L46 20" stroke="#2F4F4F" strokeWidth="2"/>
      </svg>
    )
  };

  return icons[cardName] || icons['Berserker'];
}
