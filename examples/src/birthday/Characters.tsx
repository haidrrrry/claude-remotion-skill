import React from "react";
import { birthdayTheme as t } from "./theme";

type Face = "sleep" | "surprised" | "happy" | "curious" | "excited";

export const Alex: React.FC<{
  x: number;
  y: number;
  scale?: number;
  face?: Face;
  phone?: boolean;
  keys?: boolean;
  look?: number;
  turn?: number;
  frame?: number;
  walking?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  face = "happy",
  phone = false,
  keys = false,
  look = 0,
  turn = 0,
  frame = 0,
  walking = false,
}) => {
  const eyeX = face === "curious" ? 111 : 100;
  const stride = walking ? Math.sin((frame * Math.PI) / 12) : 0;
  const bounce = walking ? Math.max(0, Math.sin((frame * Math.PI) / 6)) * 4 : Math.sin(frame / 18) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="104" cy="391" rx="60" ry="10" fill="#32251F" opacity=".22" />
      <g transform={`translate(${turn * 42} ${-bounce}) rotate(${turn * 9} 100 200)`}>
        <path
          d="M75 132 L70 241 L95 241 L102 190 L109 241 L135 241 L129 132Z"
          fill={t.room.trousers}
        />
        <g transform={`rotate(${stride * 12} 81 235)`}>
          <path d="M81 235 L76 317" fill="none" stroke={t.room.ink} strokeWidth="9" strokeLinecap="round" />
          <path d="M76 317 L63 324 L88 326" fill="#29252A" stroke={t.room.ink} strokeWidth="5" strokeLinejoin="round" />
        </g>
        <g transform={`rotate(${-stride * 12} 124 235)`}>
          <path d="M124 235 L132 317" fill="none" stroke={t.room.ink} strokeWidth="9" strokeLinecap="round" />
          <path d="M132 317 L146 324 L121 326" fill="#29252A" stroke={t.room.ink} strokeWidth="5" strokeLinejoin="round" />
        </g>

        <path
          d="M75 125 Q100 112 127 125 L141 215 Q101 229 60 214Z"
          fill={t.room.hoodie}
          stroke={t.room.ink}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path d="M81 132 Q100 157 121 132" fill="none" stroke={t.room.ink} strokeWidth="6" strokeLinecap="round" />
        <path d="M99 143 L99 212 M108 143 L108 212" stroke="#B83F31" strokeWidth="4" />

        <g transform={`rotate(${-stride * 9} 72 141)`}>
          <path d="M72 141 Q56 151 52 178 L43 219" fill="none" stroke={t.room.ink} strokeWidth="8" strokeLinecap="round" />
          <path d="M43 219 L52 224" stroke="#FFFDF8" strokeWidth="12" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${stride * 9} 129 141)`}>
          <path
            d={phone ? "M129 141 Q143 130 153 120 L160 113" : "M129 141 Q146 150 151 178 L157 207"}
            fill="none"
            stroke={t.room.ink}
            strokeWidth="8"
            strokeLinecap="round"
          />
          {phone ? (
            <>
              <path d="M150 115 L160 115" stroke="#FFFDF8" strokeWidth="12" strokeLinecap="round" />
              <g transform="translate(153 106) rotate(-12)">
                <rect x="0" y="0" width="36" height="62" rx="6" fill="#1C2027" stroke="#111116" strokeWidth="3" />
                <rect x="4" y="7" width="28" height="48" rx="3" fill="#F7B935" />
                <circle cx="18" cy="31" r="10" fill="#FFE18A" />
                <path d="M11 33 L16 27 L20 31 L26 23" fill="none" stroke="#FFF7D8" strokeWidth="2" />
              </g>
            </>
          ) : null}
        </g>
        {keys ? (
          <g transform="translate(149 204) rotate(15)">
            <circle cx="7" cy="3" r="8" fill="none" stroke="#E8C26F" strokeWidth="5" />
            <path d="M13 8 L36 31 M25 20 L30 15 M31 26 L36 21" fill="none" stroke="#D7B35F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="27" y="27" width="20" height="29" rx="6" fill="#17191E" stroke="#D5B667" strokeWidth="3" />
            <circle cx="37" cy="36" r="3" fill="#EED384" />
          </g>
        ) : null}

        <path d="M85 110 L84 131 L115 131 L114 109" fill="#FFFDF8" stroke={t.room.ink} strokeWidth="5" />
        <circle cx="100" cy="68" r="51" fill="#FFFDF8" stroke={t.room.ink} strokeWidth="8" />
        <path
          d="M51 67 Q48 30 77 17 L87 8 L90 20 L111 9 L107 22 Q135 17 151 39 L148 64 L138 54 L130 39 L117 53 L110 37 L90 53 L76 42 L61 65Z"
          fill="#111116"
          stroke={t.room.ink}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <ellipse cx={eyeX - look * 5} cy="73" rx={face === "excited" ? 7 : 5.5} ry={face === "surprised" || face === "excited" ? 9 : 6} fill="#111116" />
        <ellipse cx={eyeX + 23 - look * 5} cy="73" rx={face === "excited" ? 7 : 5.5} ry={face === "surprised" || face === "excited" ? 9 : 6} fill="#111116" />
        <path
          d={face === "surprised" || face === "excited" ? "M79 51 Q88 39 97 49" : "M79 58 Q88 52 97 57"}
          fill="none"
          stroke={t.room.ink}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={face === "surprised" || face === "excited" ? "M107 49 Q117 38 126 48" : "M107 57 Q117 52 126 57"}
          fill="none"
          stroke={t.room.ink}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {face === "surprised" ? (
          <ellipse cx="102" cy="96" rx="9" ry="12" fill="#3B2730" />
        ) : face === "sleep" ? (
          <path d="M84 76 Q89 82 95 76 M108 76 Q114 82 120 76" fill="none" stroke={t.room.ink} strokeWidth="5" strokeLinecap="round" />
        ) : (
          <path d="M86 92 Q101 107 117 91" fill="none" stroke={t.room.ink} strokeWidth="5" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};

export const SleepingAlex: React.FC<{ x: number; y: number; scale?: number; awake: number; frame?: number }> = ({
  x,
  y,
  scale = 1,
  awake,
  frame = 0,
}) => (
  <g transform={`translate(${x} ${y + Math.sin(frame / 12) * 2}) scale(${scale})`}>
    <ellipse cx="238" cy="132" rx="195" ry="25" fill="#37271F" opacity=".2" />
    <path d="M65 89 Q142 62 248 87 L310 141 L131 169 L54 135Z" fill={t.room.hoodie} stroke={t.room.ink} strokeWidth="7" />
    <path d="M175 146 L278 156 L318 172 M158 152 L257 173 L294 193" fill="none" stroke={t.room.ink} strokeWidth="8" strokeLinecap="round" />
    <path d="M257 173 L293 180" stroke="#FFFDF8" strokeWidth="13" strokeLinecap="round" />
    <path d="M88 128 L36 159 M105 139 L63 175" fill="none" stroke={t.room.ink} strokeWidth="8" strokeLinecap="round" />
    <path d="M35 158 L47 162 M62 175 L73 179" stroke="#FFFDF8" strokeWidth="12" strokeLinecap="round" />
    <circle cx="77" cy="79" r="54" fill="#FFFDF8" stroke={t.room.ink} strokeWidth="8" />
    <path d="M24 78 Q23 35 57 23 L71 11 L75 24 L96 14 L91 29 Q119 30 131 54 L126 77 L115 63 L104 48 L89 62 L76 46 L57 62 L34 82Z" fill="#111116" stroke={t.room.ink} strokeWidth="5" strokeLinejoin="round" />
    {awake < 0.5 ? (
      <path d="M56 82 Q63 87 70 82 M85 82 Q92 87 99 82" fill="none" stroke={t.room.ink} strokeWidth="5" strokeLinecap="round" />
    ) : (
      <g opacity={awake}>
        <ellipse cx="64" cy="81" rx="5" ry="7" fill="#111116" />
        <ellipse cx="90" cy="81" rx="5" ry="7" fill="#111116" />
        <path d="M66 100 Q78 112 92 100" fill="none" stroke={t.room.ink} strokeWidth="5" strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const Jamie: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M25 105 Q50 85 77 105 L84 151 L18 151Z" fill={t.room.green} />
    <circle cx="50" cy="52" r="37" fill="#FFFDF8" stroke={t.room.ink} strokeWidth="6" />
    <path d="M15 54 Q8 25 31 16 Q37 2 52 14 Q69 5 83 23 Q95 43 82 62 L72 47 L60 55 L47 39 L35 55 L24 45Z" fill="#70462F" stroke={t.room.ink} strokeWidth="4" strokeLinejoin="round" />
    <ellipse cx="39" cy="55" rx="4" ry="5" fill="#111116" />
    <ellipse cx="61" cy="55" rx="4" ry="5" fill="#111116" />
    <path d="M41 72 Q50 80 61 72" fill="none" stroke={t.room.ink} strokeWidth="4" strokeLinecap="round" />
  </g>
);
