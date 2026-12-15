import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { GarageReveal } from "./BirthdayMillionaire";
import { birthdayTheme as t } from "./theme";

const W = 1080;
const H = 1920;
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const reveal = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], { easing: t.ease.out, ...clamp });

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="luxury-marble" x2=".8" y2="1">
      <stop stopColor="#F6F1E8" />
      <stop offset=".48" stopColor="#D8D2C7" />
      <stop offset="1" stopColor="#AFA99E" />
    </linearGradient>
    <linearGradient id="night-glass" x2="0" y2="1">
      <stop stopColor="#14243D" />
      <stop offset="1" stopColor="#52677D" />
    </linearGradient>
    <linearGradient id="party-wall" x2="0" y2="1">
      <stop stopColor="#15213A" />
      <stop offset="1" stopColor="#37425A" />
    </linearGradient>
    <linearGradient id="balcony-floor" x2="0" y2="1">
      <stop stopColor="#7E828A" />
      <stop offset="1" stopColor="#333B48" />
    </linearGradient>
    <radialGradient id="warm-light">
      <stop stopColor="#FFD77A" stopOpacity=".82" />
      <stop offset="1" stopColor="#F5AA3D" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="city-glow">
      <stop stopColor="#85B8E5" stopOpacity=".7" />
      <stop offset="1" stopColor="#5E9BD5" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="car-black" x2=".8" y2="1">
      <stop stopColor="#444952" />
      <stop offset=".3" stopColor="#15171D" />
      <stop offset=".8" stopColor="#050609" />
      <stop offset="1" stopColor="#282B31" />
    </linearGradient>
    <linearGradient id="car-silver" x2=".8" y2="1">
      <stop stopColor="#F1F1EC" />
      <stop offset=".38" stopColor="#9EA7AC" />
      <stop offset="1" stopColor="#4A5058" />
    </linearGradient>
    <linearGradient id="car-red" x2=".8" y2="1">
      <stop stopColor="#E77365" />
      <stop offset=".5" stopColor="#A3222E" />
      <stop offset="1" stopColor="#4D111A" />
    </linearGradient>
    <pattern id="marble-veins" width="270" height="210" patternUnits="userSpaceOnUse">
      <path d="M-20 142 Q48 104 104 128 T228 100 L292 72 M30 221 Q72 164 129 171 T269 132" fill="none" stroke="#958E82" strokeWidth="3" opacity=".27" />
      <path d="M130 -20 Q111 31 151 70 T171 167" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity=".28" />
    </pattern>
    <filter id="room-shadow" x="-.4" y="-.4" width="1.8" height="1.8">
      <feGaussianBlur stdDeviation="18" />
    </filter>
    <clipPath id="car-driver-window">
      <path d="M302 1060 L707 1074 L728 1360 L292 1360Z" />
    </clipPath>
  </defs>
);

const cityBuildings = [
  { x: 0, top: 744, width: 88 },
  { x: 90, top: 650, width: 112 },
  { x: 204, top: 714, width: 97 },
  { x: 303, top: 588, width: 113 },
  { x: 418, top: 681, width: 91 },
  { x: 511, top: 536, width: 128 },
  { x: 641, top: 641, width: 100 },
  { x: 743, top: 579, width: 116 },
  { x: 861, top: 489, width: 101 },
  { x: 964, top: 612, width: 116 },
];

const CityBackdrop: React.FC = () => (
  <g>
    <rect width={W} height="1150" fill="url(#night-glass)" />
    <ellipse cx="760" cy="850" rx="520" ry="260" fill="url(#city-glow)" opacity=".35" />
    <path d="M0 1041 Q218 992 413 1023 T1080 1002 V1160 H0Z" fill="#182941" />
    {cityBuildings.map(({ x, top, width }, buildingIndex) => {
      const rows = Math.floor((1120 - top - 30) / 42);
      const columns = Math.floor((width - 18) / 20);
      return (
        <g key={x}>
          <path
            d={`M${x} 1120 V${top + 18} L${x + 12} ${top} H${x + width - 8} L${x + width} ${top + 18} V1120Z`}
            fill={buildingIndex % 2 ? "#213651" : "#1B2D48"}
            stroke="#40536A"
            strokeWidth="3"
          />
          {Array.from({ length: rows * columns }, (_, index) => {
            const row = Math.floor(index / columns);
            const column = index % columns;
            const lit = (row * 3 + column * 5 + buildingIndex) % 4 !== 0;
            return lit ? (
              <rect
                key={index}
                x={x + 12 + column * 20}
                y={top + 28 + row * 42}
                width="7"
                height="13"
                rx="2"
                fill={buildingIndex % 3 ? "#F3C979" : "#9CC8E8"}
                opacity={0.36 + ((row + column) % 3) * 0.14}
              />
            ) : null;
          })}
        </g>
      );
    })}
    <path d="M0 1107 Q240 1068 510 1109 T1080 1082 V1160 H0Z" fill="#101D30" opacity=".8" />
  </g>
);

type Face = "happy" | "smile" | "overwhelmed" | "curious" | "relaxed";
type AlexPose = "walk" | "armsUp" | "glass" | "wave" | "sit" | "drive" | "reach";

const LuxuryAlex: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: AlexPose;
  face?: Face;
  watch?: boolean;
  facingLeft?: boolean;
  look?: number;
  frame?: number;
}> = ({ x, y, scale = 1, pose = "walk", face = "happy", watch = false, facingLeft = false, look = 0, frame = 0 }) => {
  const sit = pose === "sit" || pose === "drive";
  const raised = pose === "armsUp";
  const holdingGlass = pose === "glass";
  const wave = pose === "wave";
  const reach = pose === "reach";
  const stride = pose === "walk" ? Math.sin((frame * Math.PI) / 12) : 0;
  const bounce = pose === "walk"
    ? Math.max(0, Math.sin((frame * Math.PI) / 12)) * 3
    : Math.sin((frame * Math.PI) / 45) * 0.8;
  return (
    <g transform={`translate(${x + (facingLeft ? 200 * scale : 0)} ${y}) scale(${facingLeft ? -scale : scale} ${scale})`}>
      {!sit ? <ellipse cx="100" cy="374" rx="68" ry="12" fill="#141820" opacity=".22" /> : null}
      <g transform={`translate(${pose === "walk" ? stride * 1.2 : 0} ${-bounce}) rotate(${pose === "walk" ? stride * 0.65 : 0} 100 210)`}>
      {sit ? (
        <>
          <path d="M60 213 L139 210 L172 265 L248 298 L240 321 L147 286 L103 253 L79 323 L55 316Z" fill="#111319" />
          <path d="M72 306 L52 343 M228 314 L251 344" stroke="#15171C" strokeWidth="9" strokeLinecap="round" />
          <path d="M45 344 L67 347 M241 345 L264 347" stroke="#15171C" strokeWidth="8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M73 221 L127 222 L139 299 L63 299Z" fill="#111319" />
          <g transform={`rotate(${stride * 12} 75 295)`}>
            <path d="M75 295 L67 357" fill="none" stroke="#111319" strokeWidth="9" strokeLinecap="round" />
            <path d="M66 357 L51 366 L81 367" fill="#17191E" stroke="#111319" strokeWidth="5" strokeLinejoin="round" />
          </g>
          <g transform={`rotate(${-stride * 12} 126 295)`}>
            <path d="M126 295 L135 357" fill="none" stroke="#111319" strokeWidth="9" strokeLinecap="round" />
            <path d="M135 357 L153 366 L122 367" fill="#17191E" stroke="#111319" strokeWidth="5" strokeLinejoin="round" />
          </g>
        </>
      )}
      <path
        d={raised
          ? "M70 128 Q100 113 130 128 L151 218 Q101 236 52 218Z"
          : "M70 128 Q100 113 130 128 L145 218 Q101 232 56 218Z"}
        fill="#15171D"
        stroke="#101116"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path d="M86 134 L100 163 L114 134 L117 218 L83 218Z" fill="#FFFDF8" />
      <path d="M84 135 Q100 160 117 135" fill="none" stroke="#101116" strokeWidth="6" />
      <path d="M97 168 L97 218 M105 168 L105 218" stroke="#D3D0C9" strokeWidth="3" />
      {watch ? <rect x="144" y="205" width="14" height="12" rx="3" fill="#D9B762" /> : null}
      {raised ? (
        <>
          <path d="M69 145 Q42 139 33 104 L20 76 M131 145 Q160 137 173 102 L184 73" fill="none" stroke="#111319" strokeWidth="8" strokeLinecap="round" />
          <circle cx="18" cy="71" r="11" fill="#FFFDF8" />
          <circle cx="186" cy="68" r="11" fill="#FFFDF8" />
        </>
      ) : holdingGlass ? (
        <>
          <path d="M70 145 Q46 152 39 186 L31 219 M131 145 Q153 142 160 166 L158 192" fill="none" stroke="#111319" strokeWidth="8" strokeLinecap="round" />
          <circle cx="30" cy="222" r="10" fill="#FFFDF8" />
          <path d="M150 177 L158 177 L164 213 L144 213Z" fill="#D2E8E8" fillOpacity=".76" stroke="#EEF7F4" strokeWidth="3" />
          <path d="M146 201 H162" stroke="#E4B765" strokeWidth="4" />
        </>
      ) : wave ? (
        <>
          <path d="M70 145 Q47 152 39 184 L31 210 M131 145 Q152 137 159 111 L162 81" fill="none" stroke="#111319" strokeWidth="8" strokeLinecap="round" />
          <circle cx="30" cy="214" r="10" fill="#FFFDF8" />
          <path d="M162 81 L151 67 M162 81 L173 66 M162 81 L162 61" stroke="#FFFDF8" strokeWidth="11" strokeLinecap="round" />
        </>
      ) : reach ? (
        <>
          <path d="M70 145 Q45 152 38 181 L30 214 M131 145 Q158 147 181 174 L200 187" fill="none" stroke="#111319" strokeWidth="8" strokeLinecap="round" />
          <circle cx="29" cy="219" r="10" fill="#FFFDF8" />
          <circle cx="203" cy="190" r="10" fill="#FFFDF8" />
        </>
      ) : sit ? (
        <>
          <path d="M70 145 Q46 152 39 184 L36 206 M131 145 Q154 149 161 181 L170 203" fill="none" stroke="#111319" strokeWidth="8" strokeLinecap="round" />
          <circle cx="35" cy="211" r="10" fill="#FFFDF8" />
          <circle cx="172" cy="208" r="10" fill="#FFFDF8" />
        </>
      ) : (
        <>
          <g transform={`rotate(${-stride * 9} 70 145)`}>
            <path d="M70 145 Q47 152 39 184 L32 212" fill="none" stroke="#111319" strokeWidth="8" strokeLinecap="round" />
            <circle cx="31" cy="217" r="10" fill="#FFFDF8" />
          </g>
          <g transform={`rotate(${stride * 9} 131 145)`}>
            <path d="M131 145 Q154 151 161 182 L169 209" fill="none" stroke="#111319" strokeWidth="8" strokeLinecap="round" />
            <circle cx="171" cy="214" r="10" fill="#FFFDF8" />
          </g>
        </>
      )}
      <path d="M85 105 L84 134 L116 134 L115 105" fill="#FFFDF8" stroke="#242128" strokeWidth="5" />
      <circle cx="100" cy="68" r="51" fill="#FFFDF8" stroke="#242128" strokeWidth="8" />
      <path d="M51 67 Q48 30 77 17 L87 8 L90 20 L111 9 L107 22 Q135 17 151 39 L148 64 L138 54 L130 39 L117 53 L110 37 L90 53 L76 42 L61 65Z" fill="#111116" stroke="#242128" strokeWidth="5" strokeLinejoin="round" />
      <ellipse cx={(facingLeft ? 82 : 88) + look * 12} cy="73" rx="5.5" ry={face === "overwhelmed" ? 9 : 6} fill="#111116" />
      <ellipse cx={(facingLeft ? 106 : 112) + look * 12} cy="73" rx="5.5" ry={face === "overwhelmed" ? 9 : 6} fill="#111116" />
      <path
        d={face === "overwhelmed" ? "M78 49 Q87 39 96 48 M105 48 Q116 38 126 48" : "M79 57 Q88 51 97 56 M105 56 Q116 51 126 57"}
        fill="none"
        stroke="#242128"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d={face === "overwhelmed" ? "M87 99 Q100 88 114 99" : "M85 93 Q101 107 117 92"}
        fill="none"
        stroke="#242128"
        strokeWidth="5"
        strokeLinecap="round"
      />
      </g>
    </g>
  );
};

const JamieCel: React.FC<{ x: number; y: number; scale?: number; sit?: boolean; waving?: boolean; frame?: number }> = ({
  x,
  y,
  scale = 1,
  sit = false,
  waving = false,
  frame = 0,
}) => {
  const stride = Math.sin((frame * Math.PI) / 12);
  const bounce = sit
    ? Math.sin((frame * Math.PI) / 45) * 0.7
    : Math.max(0, Math.sin((frame * Math.PI) / 12)) * 2.4;
  const wave = Math.sin((frame * Math.PI) / 18) * 8;
  return (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {!sit ? <ellipse cx="100" cy="367" rx="63" ry="11" fill="#111820" opacity=".22" /> : null}
    <g transform={`translate(${sit ? 0 : stride * 1.1} ${-bounce}) rotate(${sit ? 0 : stride * 0.55} 100 210)`}>
    {sit ? (
      <>
        <path d="M64 211 L133 211 L155 267 L224 292 L217 315 L135 286 L101 257 L79 314 L56 306Z" fill="#273447" />
        <path d="M64 302 L45 341 M209 311 L232 342" stroke="#20252B" strokeWidth="8" strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M75 221 L127 221 L138 296 L64 296Z" fill="#263346" />
        <g transform={`rotate(${stride * 11} 77 295)`}>
          <path d="M77 295 L69 353" fill="none" stroke="#20252B" strokeWidth="8" strokeLinecap="round" />
          <path d="M68 353 L52 362 L81 364" fill="#20252B" stroke="#20252B" strokeWidth="5" />
        </g>
        <g transform={`rotate(${-stride * 11} 126 295)`}>
          <path d="M126 295 L135 353" fill="none" stroke="#20252B" strokeWidth="8" strokeLinecap="round" />
          <path d="M135 353 L151 362 L122 364" fill="#20252B" stroke="#20252B" strokeWidth="5" />
        </g>
      </>
    )}
    <path d="M69 128 Q100 114 131 128 L145 216 Q101 230 55 216Z" fill="#4F9B68" stroke="#242128" strokeWidth="6" />
    {waving ? (
      <>
        <path d="M70 144 Q45 147 36 180 L30 209 M130 145 Q151 139 159 108 L163 79" fill="none" stroke="#20252B" strokeWidth="8" strokeLinecap="round" />
        <g transform={`rotate(${wave} 163 79)`}>
          <path d="M163 79 L151 65 M163 79 L174 65 M163 79 L163 59" stroke="#FFFDF8" strokeWidth="10" strokeLinecap="round" />
        </g>
      </>
    ) : sit ? (
      <>
        <path d="M70 144 Q44 152 38 181 L34 204 M131 145 Q155 149 161 180 L169 202" fill="none" stroke="#20252B" strokeWidth="8" strokeLinecap="round" />
        <circle cx="33" cy="210" r="10" fill="#FFFDF8" />
        <circle cx="171" cy="207" r="10" fill="#FFFDF8" />
      </>
    ) : (
      <>
        <g transform={`rotate(${-stride * 8} 70 144)`}>
          <path d="M70 144 Q45 152 38 181 L32 208" fill="none" stroke="#20252B" strokeWidth="8" strokeLinecap="round" />
          <circle cx="31" cy="213" r="10" fill="#FFFDF8" />
        </g>
        <g transform={`rotate(${stride * 8} 131 145)`}>
          <path d="M131 145 Q155 149 162 181 L170 207" fill="none" stroke="#20252B" strokeWidth="8" strokeLinecap="round" />
          <circle cx="171" cy="212" r="10" fill="#FFFDF8" />
        </g>
      </>
    )}
    <path d="M85 108 L84 133 L115 133 L114 108" fill="#FFFDF8" stroke="#242128" strokeWidth="5" />
    <circle cx="100" cy="68" r="51" fill="#FFFDF8" stroke="#242128" strokeWidth="8" />
    <path d="M50 68 Q45 36 63 22 Q69 5 88 14 Q104 2 120 17 Q143 10 151 36 Q163 55 145 79 L134 60 L122 67 L110 48 L96 64 L80 47 L66 66Z" fill="#70462F" stroke="#242128" strokeWidth="5" strokeLinejoin="round" />
    <ellipse cx="88" cy="73" rx="5.5" ry="6" fill="#111116" />
    <ellipse cx="112" cy="73" rx="5.5" ry="6" fill="#111116" />
    <path d="M79 56 Q88 50 97 55 M105 55 Q115 49 125 55" fill="none" stroke="#242128" strokeWidth="5" strokeLinecap="round" />
    <path d="M85 93 Q101 106 117 92" fill="none" stroke="#242128" strokeWidth="5" strokeLinecap="round" />
    </g>
  </g>
  );
};

const Guest: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color: string;
  hair: string;
  phone?: boolean;
  point?: boolean;
  frame?: number;
}> = ({ x, y, scale = 1, color, hair, phone = false, point = false, frame = 0 }) => (
  <g transform={`translate(${x + Math.sin(frame * Math.PI / 45) * 0.8} ${y - Math.sin(frame * Math.PI / 30) * 1.2}) scale(${scale})`}>
    <ellipse cx="80" cy="329" rx="49" ry="9" fill="#101620" opacity=".23" />
    <path d="M55 191 L105 191 L116 270 L45 270Z" fill={color} stroke="#242128" strokeWidth="5" />
    <path d="M56 267 L49 318 M105 267 L112 318" fill="none" stroke="#20252B" strokeWidth="7" strokeLinecap="round" />
    <path d={point ? "M56 210 Q37 213 28 242 L7 229" : "M56 210 Q34 219 29 251 L25 272"} fill="none" stroke="#20252B" strokeWidth="7" strokeLinecap="round" />
    <path d={phone ? "M105 210 Q127 215 135 237 L137 256" : "M105 210 Q126 218 131 250 L136 272"} fill="none" stroke="#20252B" strokeWidth="7" strokeLinecap="round" />
    {phone ? <rect x="128" y="237" width="25" height="43" rx="4" fill="#17191E" stroke="#D2B465" strokeWidth="3" /> : null}
    <circle cx="80" cy="110" r="40" fill="#FFFDF8" stroke="#242128" strokeWidth="6" />
    <path d={`M40 107 Q38 74 61 66 L74 55 L83 68 Q111 57 120 83 L117 108 L104 92 L91 101 L77 84 L62 103Z`} fill={hair} stroke="#242128" strokeWidth="4" strokeLinejoin="round" />
    <ellipse cx="69" cy="112" rx="4" ry="5" fill="#111116" />
    <ellipse cx="91" cy="112" rx="4" ry="5" fill="#111116" />
    <path d="M68 131 Q80 140 93 131" fill="none" stroke="#242128" strokeWidth="4" strokeLinecap="round" />
  </g>
);

const Car: React.FC<{ x: number; y: number; scale?: number; color: "black" | "silver" | "red"; facing?: "left" | "right" }> = ({
  x,
  y,
  scale = 1,
  color,
  facing = "right",
}) => (
  <g transform={`translate(${x} ${y}) scale(${facing === "left" ? -scale : scale} ${scale})`}>
    <ellipse cx="474" cy="361" rx="443" ry="45" fill="#12151B" opacity=".3" filter="url(#room-shadow)" />
    <path d="M58 254 Q102 193 225 160 L351 78 Q402 43 480 48 L635 81 Q706 107 762 186 L855 222 Q909 238 922 282 L911 333 Q894 371 824 378 L117 378 Q50 370 39 328 L42 282 Q44 264 58 254Z" fill={`url(#car-${color})`} stroke="#111319" strokeWidth="11" />
    <path d="M256 163 L369 91 Q402 69 474 73 L533 82 L557 168Z" fill="#A3C1C3" stroke="#303840" strokeWidth="9" />
    <path d="M577 87 L635 103 Q693 126 732 187 L578 177Z" fill="#819FA6" stroke="#303840" strokeWidth="9" />
    <path d="M563 82 L570 180 M245 178 L741 195" stroke="#20242A" strokeWidth="11" />
    <path d="M69 274 Q233 252 411 261 Q660 262 892 291" fill="none" stroke="#E7E7DE" strokeWidth="7" opacity=".58" />
    <path d="M72 276 L160 253 L141 285 L67 304Z" fill="#FFF0B7" />
    <path d="M824 256 L879 277 L862 300 L811 288Z" fill="#D75D50" />
    <path d="M195 357 Q204 287 282 287 Q359 289 371 357Z" fill="#111319" stroke="#090A0D" strokeWidth="9" />
    <path d="M642 357 Q649 287 724 287 Q799 289 810 357Z" fill="#111319" stroke="#090A0D" strokeWidth="9" />
    <circle cx="283" cy="352" r="44" fill="#9DA2A3" stroke="#050608" strokeWidth="11" />
    <circle cx="283" cy="352" r="17" fill="#30343A" />
    <circle cx="725" cy="352" r="44" fill="#9DA2A3" stroke="#050608" strokeWidth="11" />
    <circle cx="725" cy="352" r="17" fill="#30343A" />
  </g>
);

const OpeningImage: React.FC<{ src: string; frame: number }> = ({ src, frame }) => (
  frame < 5 ? (
    <AbsoluteFill style={{ opacity: interpolate(frame, [0, 4], [1, 0], clamp) }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  ) : null
);

const MansionEntry: React.FC<{ frame: number }> = ({ frame }) => {
  const door = reveal(frame, 3, 22);
  const walk = reveal(frame, 2, 29);
  const bob = Math.sin(frame * Math.PI / 18) * 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <rect width={W} height={H} fill="#E9DABF" />
      <circle cx="867" cy="286" r="335" fill="url(#warm-light)" />
      <rect x="0" y="0" width={W} height="1195" fill="#E8DFCF" />
      <path d="M0 1050 L1080 1010 L1080 1920 H0Z" fill="#73815F" />
      <path d="M0 1300 L1080 1210 L1080 1920 H0Z" fill="#C5B893" />
      <path d="M0 1500 L1080 1410 M0 1710 L1080 1620" stroke="#978C72" strokeWidth="7" opacity=".5" />
      <path d="M58 1140 L111 502 L1032 514 L1087 1159Z" fill="#E5D8C1" stroke="#B8AA91" strokeWidth="12" />
      <path d="M58 1140 L111 502 L1032 514 L1087 1159Z" fill="url(#marble-veins)" opacity=".55" />
      <path d="M105 511 L319 237 L966 264 L1037 516" fill="#F4E9D2" stroke="#AB9E88" strokeWidth="13" />
      <path d="M171 515 L319 304 L946 322 L1002 522Z" fill="#344654" />
      <path d="M197 515 L344 329 L749 337 L777 537Z" fill="#87AEB0" />
      <path d="M806 338 L928 341 L978 534 L828 531Z" fill="#93B7B6" />
      <path d="M789 323 L800 1128 M533 329 L545 1120 M172 543 L1013 550" stroke="#EADFCB" strokeWidth="22" />
      <g transform={`translate(${door * -225} 0)`}>
        <path d="M551 541 L794 530 L799 1126 L551 1137Z" fill="#637E86" fillOpacity=".52" stroke="#F7ECD8" strokeWidth="16" />
        <path d="M803 532 L1030 545 L1046 1137 L808 1126Z" fill="#819DA1" fillOpacity=".48" stroke="#F7ECD8" strokeWidth="16" />
        <path d="M685 537 L689 1128 M911 538 L926 1136" stroke="#D9CBAE" strokeWidth="8" />
        <circle cx="777" cy="849" r="9" fill="#D8BE78" />
      </g>
      <path d="M65 1212 Q151 1031 217 1217 Q170 1288 65 1212Z M886 1217 Q958 1024 1047 1215 Q995 1285 886 1217Z" fill="#52734C" />
      <path d="M0 1370 L536 1148 L1080 1361 L1080 1443 L0 1495Z" fill="#D6C9AD" />
      <LuxuryAlex x={92 + walk * 391} y={1270 - bob} scale={1.04} pose="walk" face="happy" frame={frame} />
    </svg>
  );
};

const MansionInterior: React.FC<{ frame: number }> = ({ frame }) => {
  const walk = reveal(frame, 0, 52);
  const camera = reveal(frame, 0, 59);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <g transform={`translate(0 ${camera * 34}) scale(${1 + camera * 0.045})`}>
        <rect width={W} height={H} fill="#241E1B" />
        <path d="M0 0 H1080 V1120 L0 1245Z" fill="#302821" />
        <path d="M0 0 L540 226 L540 1117 L0 1240Z" fill="#49382D" />
        <path d="M1080 0 L540 226 L540 1117 L1080 1000Z" fill="#3A2D26" />
        <path d="M0 0 L540 226 L1080 0 M0 0 V1240 M1080 0 V1000" fill="none" stroke="#77604A" strokeWidth="14" opacity=".72" />
        <path d="M0 1240 L540 1117 L1080 1000 V1920 H0Z" fill="url(#luxury-marble)" />
        <path d="M0 1240 L540 1117 L1080 1000 V1920 H0Z" fill="url(#marble-veins)" opacity=".82" />
        <path d="M540 1117 L540 1920 M0 1495 L540 1372 L1080 1254 M0 1750 L540 1627 L1080 1508" fill="none" stroke="#8E8579" strokeWidth="7" opacity=".55" />
        <path d="M0 1250 L540 1117 M90 1920 L490 1129 M365 1920 L520 1122 M720 1920 L563 1112 M1020 1920 L590 1105" fill="none" stroke="#F6F1E8" strokeWidth="9" opacity=".34" />
        <g opacity=".95">
          <path d="M36 354 L236 304 L236 704 L36 758Z" fill="#201A17" stroke="#C4A875" strokeWidth="12" />
          <path d="M56 373 L216 333 L216 684 L56 726Z" fill="#59616A" />
          <path d="M67 623 Q126 478 200 410 V674Z" fill="#8C6349" opacity=".8" />
          <path d="M60 622 Q120 540 208 594 M69 484 Q128 416 202 453" fill="none" stroke="#D7C39B" strokeWidth="7" opacity=".78" />
          <path d="M36 879 L236 827 L236 1010 L36 1067Z" fill="#201A17" stroke="#C4A875" strokeWidth="12" />
          <path d="M56 894 L216 854 L216 992 L56 1037Z" fill="#52616A" />
          <path d="M66 1006 Q112 883 202 876 V995Z" fill="#6F846C" opacity=".82" />
          <path d="M844 340 L1044 294 L1044 686 L844 731Z" fill="#201A17" stroke="#C4A875" strokeWidth="12" />
          <path d="M864 359 L1024 323 L1024 667 L864 700Z" fill="#495761" />
          <path d="M874 643 Q933 455 1010 392 V672Z" fill="#8B6B4F" opacity=".82" />
          <path d="M862 599 Q929 537 1020 566 M874 458 Q947 403 1014 436" fill="none" stroke="#D7C39B" strokeWidth="7" opacity=".78" />
          <path d="M844 853 L1044 808 L1044 995 L844 1038Z" fill="#201A17" stroke="#C4A875" strokeWidth="12" />
          <path d="M864 870 L1024 835 L1024 976 L864 1009Z" fill="#52616A" />
          <path d="M875 984 Q925 860 1010 857 V984Z" fill="#748265" opacity=".82" />
        </g>
        <g transform="translate(0 0)">
          <path d="M294 1048 Q320 996 346 1048 L337 1120 H303Z" fill="#B9A17D" stroke="#5C4936" strokeWidth="8" />
          <ellipse cx="320" cy="970" rx="30" ry="43" fill="#C9B693" stroke="#5C4936" strokeWidth="8" />
          <path d="M296 1000 L278 1030 L362 1030 L344 1000 M303 1117 L290 1155 M337 1117 L350 1155" fill="none" stroke="#5C4936" strokeWidth="9" />
          <path d="M730 1022 Q754 974 778 1022 L770 1084 H738Z" fill="#B9A17D" stroke="#5C4936" strokeWidth="8" />
          <ellipse cx="754" cy="953" rx="27" ry="39" fill="#C9B693" stroke="#5C4936" strokeWidth="8" />
          <path d="M734 980 L719 1005 L789 1005 L774 980 M739 1082 L728 1116 M769 1082 L781 1116" fill="none" stroke="#5C4936" strokeWidth="9" />
        </g>
        <path d="M511 233 V1058 M569 233 V1051" stroke="#927454" strokeWidth="10" opacity=".8" />
        <path d="M532 258 L550 258 L563 1094 L518 1100Z" fill="#9A7955" opacity=".45" />
        <path d="M523 300 L548 300 M520 488 L551 488 M516 698 L554 698 M510 924 L559 924" stroke="#D3B783" strokeWidth="8" opacity=".75" />
      </g>
      <LuxuryAlex
        x={430 + walk * 260}
        y={1235 - Math.sin(walk * Math.PI) * 14}
        scale={1.08 - walk * 0.08}
        pose="walk"
        face="curious"
        look={Math.sin(frame / 11) * 0.28}
        frame={frame}
      />
    </svg>
  );
};

const MansionGarage: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <GarageReveal
      frame={frame}
      character={
        <LuxuryAlex
          x={5}
          y={1195}
          scale={1.02}
          pose="reach"
          face="happy"
          look={0.8}
          frame={frame}
        />
      }
    />
  );
};

const DriverCar: React.FC<{ frame: number }> = ({ frame }) => {
  const settle = 1 + Math.sin(frame / 17) * 0.003;
  const streetTravel = (frame * 8) % 1520;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <rect width={W} height={H} fill="#17232E" />
      <path d="M0 924 L1080 830 V1210 H0Z" fill="#202C37" />
      <g transform={`translate(${-streetTravel} 0)`}>
        {Array.from({ length: 14 }, (_, index) => {
          const x = index * 190 - 260;
          const height = 280 + ((index * 53) % 250);
          return (
            <g key={index}>
              <path d={`M${x} ${900 - height} H${x + 152} V900 H${x}Z`} fill={index % 2 ? "#243643" : "#202F3B"} />
              {Array.from({ length: 12 }, (_, light) => (
                <rect
                  key={light}
                  x={x + 16 + (light % 3) * 42}
                  y={900 - height + 48 + Math.floor(light / 3) * 42}
                  width="10"
                  height="19"
                  rx="2"
                  fill={light % 4 === 0 ? "#F0C875" : "#73909A"}
                  opacity=".72"
                />
              ))}
            </g>
          );
        })}
      </g>
      <path d="M0 900 L1080 830 V1040 L0 1125Z" fill="#47535B" />
      <path d="M0 1100 L1080 1018 V1920 H0Z" fill="#30373C" />
      <path d="M0 1111 L1080 1028" stroke="#D8D0BA" strokeWidth="10" opacity=".65" />
      <g transform={`translate(${-streetTravel * 0.55} 0)`} opacity=".82">
        <path d="M145 868 L145 510 M97 526 L195 526 M935 803 L935 466 M894 478 L976 478" stroke="#A7B2B4" strokeWidth="12" />
        <circle cx="145" cy="544" r="52" fill="#F2D28E" opacity=".12" />
        <circle cx="935" cy="497" r="44" fill="#F2D28E" opacity=".12" />
        <circle cx="145" cy="530" r="16" fill="#F6D99A" />
        <circle cx="935" cy="484" r="14" fill="#F6D99A" />
      </g>
      <path d="M0 1255 L1080 1217 V1920 H0Z" fill="url(#car-black)" />
      <path d="M0 1410 L1080 1370 M0 1490 L1080 1452" stroke="#7D828B" strokeWidth="7" opacity=".35" />
      <g transform={`translate(${-streetTravel * 1.8} 0)`} stroke="#E8D59D" strokeLinecap="round" opacity=".86">
        <path d="M-250 1810 H-80 M130 1760 H282 M490 1710 H636 M850 1660 H991 M1200 1610 H1370 M1510 1560 H1680" strokeWidth="15" />
      </g>
      <g transform={`translate(0 0) scale(${settle} 1)`}>
        <path d="M85 1482 Q132 1277 310 1228 L470 1062 Q534 1011 649 1036 L793 1080 Q862 1104 908 1218 L1036 1283 L1048 1451 Q1027 1541 917 1564 L163 1561 Q84 1548 85 1482Z" fill="url(#car-black)" stroke="#080A0F" strokeWidth="14" />
        <path d="M323 1232 L480 1083 Q536 1047 634 1067 L694 1088 L730 1254Z" fill="#293642" stroke="#1B222B" strokeWidth="11" />
        <path d="M751 1093 L786 1105 Q842 1131 879 1229 L751 1244Z" fill="#617F89" stroke="#1B222B" strokeWidth="11" />
        <g clipPath="url(#car-driver-window)">
          <LuxuryAlex x={472} y={1047} scale={1.28} pose="drive" face="happy" frame={frame} />
        </g>
        <circle cx="623" cy="1304" r="52" fill="none" stroke="#11141A" strokeWidth="13" />
        <circle cx="623" cy="1304" r="12" fill="#B5B8B8" />
        <path d="M731 1087 L744 1357 M296 1360 L887 1360" stroke="#14181F" strokeWidth="15" />
        <path d="M95 1437 Q400 1404 1032 1439" fill="none" stroke="#838991" strokeWidth="9" opacity=".6" />
        <path d="M236 1542 Q247 1448 332 1448 Q419 1448 432 1544 M719 1541 Q732 1448 817 1448 Q903 1448 916 1541" fill="#101318" stroke="#08090C" strokeWidth="10" />
        <circle cx="334" cy="1532" r="45" fill="#9DA2A3" stroke="#07090D" strokeWidth="12" />
        <circle cx="817" cy="1532" r="45" fill="#9DA2A3" stroke="#07090D" strokeWidth="12" />
        <path d="M109 1384 L214 1360 L190 1395 L100 1416Z" fill="#FFE9A7" />
        <path d="M962 1376 L1020 1396 L1003 1420 L953 1406Z" fill="#D75D50" />
      </g>
    </svg>
  );
};

export const BirthdayMillionaireClip3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#EDE5D5" }}>
      {frame < 30 ? <MansionEntry frame={frame} /> : null}
      {frame >= 30 && frame < 90 ? <MansionInterior frame={frame - 30} /> : null}
      {frame >= 90 && frame < 180 ? <MansionGarage frame={frame - 90} /> : null}
      {frame >= 180 ? <DriverCar frame={frame - 180} /> : null}
      <OpeningImage src="birthday/clip2-final-v3.png" frame={frame} />
    </AbsoluteFill>
  );
};

const PartyRoom: React.FC<{ frame: number; walkout?: number }> = ({ frame, walkout = 0 }) => {
  const crowdShift = reveal(frame, 182, 232);
  const turn = reveal(frame, 232, 262);
  const approach = reveal(frame, 253, 299);
  const alexX = walkout > 0
    ? interpolate(walkout, [0, 0.42, 1], [640, 370, 580], clamp)
    : 550 + approach * 90;
  const jamieX = walkout > 0
    ? interpolate(walkout, [0, 0.42, 1], [68, 340, 500], clamp)
    : 68;
  const crowdOpacity = interpolate(frame, [0, 78, 82, 89], [0, 0, 1, 1], clamp);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <rect width={W} height={H} fill="url(#party-wall)" />
      <CityBackdrop />
      <circle cx="185" cy="346" r="250" fill="url(#warm-light)" opacity=".57" />
      <circle cx="890" cy="318" r="269" fill="url(#city-glow)" opacity=".36" />
      <path d="M0 1086 Q540 1048 1080 1086" fill="none" stroke="#D7C8A7" strokeWidth="20" />
      <path d="M0 1113 Q540 1075 1080 1113" fill="none" stroke="#435361" strokeWidth="11" />
      <path d="M76 1078 V1299 M248 1070 V1282 M420 1065 V1266 M592 1061 V1248 M764 1062 V1232 M936 1071 V1218" stroke="#C5B995" strokeWidth="13" />
      <path d="M0 1220 L1080 1110 V1920 H0Z" fill="#6C7280" />
      <path d="M0 1220 L1080 1110 V1920 H0Z" fill="url(#marble-veins)" opacity=".75" />
      <path d="M0 1490 L1080 1380 M0 1735 L1080 1622" stroke="#293444" strokeWidth="8" opacity=".72" />
      <path d="M205 1920 L510 1181 M539 1920 L589 1171 M0 1908 L508 1181 M1080 1895 L590 1172" stroke="#DFD7CB" strokeWidth="7" opacity=".38" />
      <path d="M67 1382 Q249 1325 411 1382 L411 1522 Q236 1573 67 1528Z" fill="#493C32" stroke="#241E1A" strokeWidth="8" />
      <path d="M80 1344 Q239 1293 397 1344 L411 1400 Q232 1441 67 1400Z" fill="#765C42" />
      <path d="M98 1526 L96 1644 M382 1514 L389 1637" stroke="#3A2D23" strokeWidth="22" />
      <ellipse cx="829" cy="1664" rx="185" ry="32" fill="#252A34" opacity=".25" />
      <path d="M665 1545 L978 1531 L1004 1571 L640 1588Z" fill="#4B4036" />
      <path d="M700 1582 L694 1647 M954 1573 L967 1639" stroke="#302820" strokeWidth="18" />
      <Guest x={61} y={1073} scale={.67} color="#6B477C" hair="#372B34" frame={frame} />
      <Guest x={859} y={1040} scale={.73} color="#D6A75F" hair="#281D22" frame={frame} />
      <g opacity={crowdOpacity}>
        <Guest x={167 - crowdShift * 75} y={1065} scale={.8} color="#325976" hair="#17191F" phone frame={frame} />
        <Guest x={702 + crowdShift * 41} y={1030} scale={.76} color="#8B3E46" hair="#4A3025" phone point frame={frame} />
        <Guest x={522 + crowdShift * 15} y={1005} scale={.68} color="#3C7461" hair="#17191F" point frame={frame} />
      </g>
      <LuxuryAlex
        x={alexX}
        y={1080 + (approach < .5 ? 0 : (1 - approach) * 95)}
        scale={1.09}
        pose={walkout > 0 ? (walkout > 0.85 ? "reach" : "walk") : (approach < .7 ? "glass" : "reach")}
        face={frame > 154 && frame < 235 ? "overwhelmed" : "happy"}
        facingLeft={walkout > 0 ? walkout < 0.42 : approach > .7}
        look={Math.sin(frame / 22) * .55}
        frame={walkout * 60}
      />
      {approach > .7 ? (
        <g transform="translate(340 1352)">
          <path d="M0 0 L19 0 L22 42 L-3 42Z" fill="#D9E7E6" fillOpacity=".75" stroke="#F0F6ED" strokeWidth="3" />
          <path d="M-1 23 H21" stroke="#E8BD70" strokeWidth="4" />
        </g>
      ) : null}
      <g opacity={reveal(frame, 228, 249)}>
        <JamieCel x={jamieX} y={1056} scale={.82} waving={walkout < 0.07} frame={walkout * 60} />
      </g>
      <g opacity={turn} transform="translate(0 -10)">
        <path d="M371 1184 Q324 1150 289 1104" fill="none" stroke="#F5DB9C" strokeWidth="7" strokeLinecap="round" opacity=".75" />
      </g>
    </svg>
  );
};

const MoneyExchange: React.FC<{ frame: number }> = ({ frame }) => {
  const offer = reveal(frame, 5, 24);
  const take = reveal(frame, 43, 59);
  const billX = interpolate(frame, [0, 24, 43, 59], [385, 500, 575, 900], {
    easing: t.ease.inOut,
    ...clamp,
  });
  const billY = interpolate(frame, [0, 24, 43, 59], [1270, 1245, 1215, 1120], {
    easing: t.ease.inOut,
    ...clamp,
  });
  const billOpacity = interpolate(frame, [48, 59], [1, 0], clamp);
  const guestHandX = interpolate(frame, [0, 22, 43, 59], [0, -235, -235, 100], {
    easing: t.ease.inOut,
    ...clamp,
  });
  const guestHandY = interpolate(frame, [0, 22, 43, 59], [0, 0, 0, -80], {
    easing: t.ease.inOut,
    ...clamp,
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <rect width={W} height={H} fill="#17243B" />
      <CityBackdrop />
      <path d="M0 1090 Q542 1006 1080 1082 V1920 H0Z" fill="#262B32" stroke="#14191F" strokeWidth="16" />
      <path d="M0 1121 Q542 1038 1080 1113" fill="none" stroke="#AEB3B3" strokeWidth="8" opacity=".72" />
      <path d="M0 1452 Q360 1394 710 1418 T1080 1380 M0 1713 Q363 1650 711 1677 T1080 1634" fill="none" stroke="#8F969A" strokeWidth="6" opacity=".32" />
      <path d="M205 1920 L476 1110 M690 1920 L583 1099 M1080 1744 L697 1094" fill="none" stroke="#D8DDE0" strokeWidth="5" opacity=".2" />
      <circle cx="158" cy="374" r="220" fill="url(#warm-light)" opacity=".37" />
      <circle cx="924" cy="418" r="260" fill="url(#city-glow)" opacity=".32" />
      <g transform={`translate(${interpolate(offer, [0, 1], [70, 0])} 0)`}>
        <path d="M-30 1182 Q82 1155 175 1120 L325 1198 L452 1234 L470 1292 L360 1318 L222 1281 L93 1330Z" fill="#12161D" />
        <path d="M296 1210 Q364 1234 425 1253 L505 1243" fill="none" stroke="#111319" strokeWidth="35" strokeLinecap="round" />
        <path d="M491 1226 Q513 1208 533 1224 Q550 1242 531 1263 Q512 1279 492 1258Z" fill="#FFFDF8" stroke="#242128" strokeWidth="6" />
      </g>
      <g transform={`translate(${guestHandX} ${guestHandY})`}>
        <path d="M1110 1115 L994 1140 L900 1175 L785 1200" fill="none" stroke="#6D477C" strokeWidth="100" strokeLinecap="round" />
        <path d="M804 1187 Q782 1161 761 1179 L750 1191 Q738 1214 761 1234 L810 1273 Q832 1289 852 1269 L864 1256 Q880 1235 858 1214Z" fill="#FFFDF8" stroke="#242128" strokeWidth="7" strokeLinejoin="round" />
      </g>
      <g
        opacity={billOpacity}
        transform={`translate(${billX} ${billY}) rotate(${interpolate(take, [0, 1], [0, -18])})`}
      >
        <rect x="-116" y="-62" width="232" height="124" rx="12" fill="#70A47C" stroke="#263D31" strokeWidth="9" />
        <rect x="-94" y="-43" width="188" height="86" rx="8" fill="none" stroke="#D3E5C8" strokeWidth="5" />
        <circle cx="0" cy="0" r="30" fill="#D8E6CB" stroke="#3B6547" strokeWidth="6" />
        <path d="M-73 0 H-48 M50 0 H75 M0 -46 V-32 M0 32 V46" stroke="#E5EACD" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const BirthdayMillionaireClip4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#17243B" }}>
      {frame >= 180 && frame < 240 ? (
        <MoneyExchange frame={frame - 180} />
      ) : (
        <PartyRoom frame={frame} />
      )}
      <OpeningImage src="birthday/clip3-final-v4.png" frame={frame} />
    </AbsoluteFill>
  );
};

const Balcony: React.FC<{ frame: number }> = ({ frame }) => {
  const open = reveal(frame, 13, 61);
  const sit = reveal(frame, 0, 58);
  const pullBack = interpolate(frame, [210, 299], [1.08, 0.84], { easing: t.ease.inOut, ...clamp });
  const watchDrop = reveal(frame, 179, 214);
  const pizzaOpen = reveal(frame, 0, 38);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <rect width={W} height={H} fill="#101B30" />
      <CityBackdrop />
      <circle cx="790" cy="446" r="310" fill="url(#city-glow)" opacity=".35" />
      <path d="M0 877 L1080 783 V1280 L0 1395Z" fill="#13243A" stroke="#E0D3B7" strokeWidth="19" />
      <path d="M28 911 L1052 821 V1254 L28 1364Z" fill="#1C3048" />
      <path d="M180 897 V1347 M366 881 V1328 M552 864 V1310 M740 847 V1292 M922 831 V1272" stroke="#C7BFAF" strokeWidth="13" />
      <path d="M32 1137 Q158 1094 289 1144 V1320 L32 1354Z M565 1072 Q711 1028 869 1077 V1278 L565 1308Z" fill="#17283C" />
      <g fill="#F6C96C">
        <circle cx="95" cy="1209" r="10" /><circle cx="239" cy="1166" r="11" /><circle cx="341" cy="1241" r="8" />
        <circle cx="641" cy="1174" r="11" /><circle cx="797" cy="1136" r="8" /><circle cx="976" cy="1202" r="11" />
      </g>
      <rect x="0" y="0" width="470" height="1296" fill="#DAB66D" opacity=".16" />
      <path d="M0 0 H455 L502 1211 L0 1316Z" fill="#F6E4C3" opacity=".19" />
      <path d="M0 1323 L1080 1218 V1920 H0Z" fill="url(#balcony-floor)" />
      <path d="M0 1530 L1080 1434 M0 1764 L1080 1660" stroke="#222C3A" strokeWidth="8" opacity=".58" />
      <path d="M0 1918 L370 1309 M397 1920 L543 1290 M1080 1915 L676 1277" stroke="#AEB0B1" strokeWidth="6" opacity=".24" />
      <g opacity={open}>
        <path d="M441 148 L702 148 L702 1107 L441 1111Z" fill="#26394F" fillOpacity=".6" stroke="#D7C59F" strokeWidth="15" />
        <path d="M721 148 L1044 148 L1044 1105 L721 1107Z" fill="#1E3249" fillOpacity=".57" stroke="#D7C59F" strokeWidth="15" />
        <path d="M705 154 V1110 M868 157 V1108" stroke="#D7C59F" strokeWidth="9" />
        <circle cx="681" cy="677" r="8" fill="#D4B96F" />
      </g>
      <g transform={`translate(0 0) scale(${pullBack})`}>
        <path d="M477 1465 Q551 1415 641 1456 L641 1558 Q553 1591 477 1554Z" fill="#4B4137" stroke="#252627" strokeWidth="8" />
        <path d="M482 1554 L478 1647 M628 1556 L641 1649" stroke="#28282A" strokeWidth="19" />
        <path d="M663 1443 Q744 1409 811 1448 L811 1550 Q746 1582 663 1547Z" fill="#48433D" stroke="#252627" strokeWidth="8" />
        <path d="M675 1546 L669 1641 M799 1547 L811 1644" stroke="#28282A" strokeWidth="19" />
        <LuxuryAlex x={486} y={1193 + (1 - sit) * 94} scale={.91} pose="sit" face="relaxed" watch frame={frame} />
        <JamieCel x={653} y={1192 + (1 - sit) * 94} scale={.88} sit frame={frame} />
        <path d="M482 1461 L851 1431 L904 1481 L449 1519Z" fill="#674A35" stroke="#382D25" strokeWidth="8" />
        <path d="M508 1509 L500 1608 M834 1489 L846 1595" stroke="#392E25" strokeWidth="18" />
        <path d="M571 1416 Q679 1387 809 1410 L830 1459 L550 1483Z" fill="#E0C18C" stroke="#624D38" strokeWidth="7" />
        <g opacity={pizzaOpen}>
          <ellipse cx="692" cy="1416" rx="113" ry="37" fill="#C85439" stroke="#744127" strokeWidth="7" />
          <ellipse cx="692" cy="1412" rx="97" ry="29" fill="#F2D584" />
          <g fill="#A64332">
            <circle cx="640" cy="1405" r="8" /><circle cx="679" cy="1426" r="8" /><circle cx="722" cy="1402" r="9" />
            <circle cx="754" cy="1420" r="7" /><circle cx="653" cy="1424" r="6" /><circle cx="704" cy="1399" r="6" />
          </g>
          <g fill="#587344">
            <circle cx="676" cy="1404" r="4" /><circle cx="733" cy="1430" r="4" /><circle cx="624" cy="1417" r="4" />
          </g>
        </g>
        <g transform={`rotate(${-22 * pizzaOpen} 558 1409)`}>
          <path d="M558 1409 L811 1394 L829 1464 L549 1483Z" fill="#BD976B" stroke="#5E4937" strokeWidth="7" />
          <path d="M578 1414 L794 1401 L798 1434 L572 1449Z" fill="#A27A51" />
        </g>
        <ellipse cx="527" cy="1472" rx="40" ry="13" fill="#F5EEE1" stroke="#5B4B3A" strokeWidth="5" />
        <ellipse cx="832" cy="1448" rx="40" ry="13" fill="#F5EEE1" stroke="#5B4B3A" strokeWidth="5" />
        <g transform={`translate(${820 + watchDrop * 27} ${1393 + watchDrop * 18}) rotate(-14)`}>
          <path d="M0 13 Q24 0 46 12 L42 33 Q22 39 1 32Z" fill="#D5B45E" stroke="#463D2E" strokeWidth="4" />
          <circle cx="23" cy="21" r="8" fill="#263341" />
        </g>
      </g>
    </svg>
  );
};

const BalconyArrival: React.FC<{ frame: number }> = ({ frame }) => {
  const walk = reveal(frame, 0, 29);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <rect width={W} height={H} fill="#101B30" />
      <CityBackdrop />
      <circle cx="785" cy="381" r="319" fill="url(#city-glow)" opacity=".4" />
      <path d="M24 148 L1052 148 L1052 1224 L24 1328Z" fill="#17283F" stroke="#D3C5A6" strokeWidth="19" />
      <path d="M50 178 L1026 178 L1026 1192 L50 1284Z" fill="#23374E" />
      <path d="M218 164 V1268 M469 159 V1244 M720 157 V1220 M899 157 V1200 M38 758 L1037 708" stroke="#D1C4AC" strokeWidth="14" />
      <path d="M56 987 Q197 933 366 984 V1254 L56 1283Z M732 921 Q865 884 1016 925 V1188 L732 1215Z" fill="#152941" />
      <g fill="#F2C96F">
        <circle cx="116" cy="1079" r="11" /><circle cx="319" cy="1099" r="9" /><circle cx="808" cy="1035" r="12" />
        <circle cx="971" cy="1088" r="10" /><circle cx="585" cy="1138" r="9" />
      </g>
      <path d="M0 1280 L1080 1172 V1920 H0Z" fill="url(#balcony-floor)" />
      <path d="M0 1515 L1080 1406 M0 1753 L1080 1642" stroke="#202B39" strokeWidth="8" opacity=".54" />
      <path d="M0 1918 L370 1271 M430 1920 L551 1248 M1080 1914 L665 1236" stroke="#B6B7B6" strokeWidth="6" opacity=".27" />
      <path d="M205 1392 Q358 1342 509 1395 L509 1534 Q358 1575 205 1530Z" fill="#4B4137" stroke="#252627" strokeWidth="8" />
      <path d="M212 1528 L206 1637 M493 1523 L503 1634" stroke="#28282A" strokeWidth="20" />
      <path d="M559 1374 Q701 1332 828 1381 L828 1520 Q697 1561 559 1518Z" fill="#48433D" stroke="#252627" strokeWidth="8" />
      <path d="M571 1515 L565 1627 M816 1517 L826 1628" stroke="#28282A" strokeWidth="20" />
      <LuxuryAlex x={580 - walk * 94} y={1139} scale=".91" pose="walk" face="happy" frame={frame} />
      <JamieCel x={500 + walk * 153} y={1139} scale=".88" waving={walk < 0.1} frame={frame} />
      <path d="M454 1664 L599 1652" stroke="#D8C9AC" strokeWidth="7" opacity=".4" />
    </svg>
  );
};

const BalconyClose: React.FC<{ frame: number }> = ({ frame }) => (
  <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
    <Defs />
    <rect width={W} height={H} fill="url(#night-glass)" />
    <path d="M0 0 H1080 V1200 L0 1300Z" fill="#192B42" />
    <CityBackdrop />
    <path d="M0 1260 L1080 1190 V1920 H0Z" fill="#4B515B" />
    <circle cx="872" cy="390" r="300" fill="url(#city-glow)" opacity=".48" />
    <path d="M32 177 L436 177 L436 908 L32 908Z" fill="#B48C4F" opacity=".38" />
    <path d="M52 204 L416 204 L416 882 L52 882Z" fill="#F1C773" opacity=".18" />
    <g fill="#FFD47A" opacity=".8">
      <circle cx="123" cy="320" r="11" /><circle cx="191" cy="366" r="9" /><circle cx="264" cy="316" r="12" />
      <circle cx="341" cy="385" r="10" /><circle cx="151" cy="462" r="9" /><circle cx="305" cy="492" r="11" />
    </g>
    <g fill="#F2C96F">
      <circle cx="724" cy="754" r="13" /><circle cx="865" cy="828" r="11" /><circle cx="957" cy="699" r="10" />
      <circle cx="635" cy="925" r="9" /><circle cx="1006" cy="1030" r="13" />
    </g>
    <Guest x={72} y={581} scale={.72} color="#98634E" hair="#201C25" frame={frame} />
    <Guest x={301} y={566} scale={.67} color="#38596B" hair="#402D28" frame={frame} />
    <JamieCel x={684} y={976} scale={.62} sit frame={frame} />
    <path d="M132 889 Q312 832 497 884 L497 1054 Q305 1103 132 1050Z" fill="#28364A" />
    <path d="M523 849 Q713 804 907 864 L907 1038 Q711 1092 523 1034Z" fill="#25364C" />
    <path d="M125 1245 Q347 1190 538 1252 L538 1503 Q336 1557 125 1501Z" fill="#15191F" stroke="#0C1017" strokeWidth="14" />
    <path d="M216 1265 L295 1131 Q330 1082 406 1094 L456 1111 L467 1306Z" fill="#15171D" stroke="#101116" strokeWidth="8" />
    <path d="M469 1113 L524 1127 Q582 1157 607 1265 L481 1286Z" fill="#FFFDF8" stroke="#242128" strokeWidth="8" />
    <circle cx="378" cy="1080" r="108" fill="#FFFDF8" stroke="#242128" strokeWidth="11" />
    <path d="M272 1080 Q267 1010 315 979 L339 949 L359 971 L399 944 L395 972 Q469 967 484 1037 L474 1083 L449 1050 L424 1029 L406 1052 L380 1019 L351 1049 L324 1027 L287 1072Z" fill="#111116" stroke="#242128" strokeWidth="7" strokeLinejoin="round" />
    <ellipse cx="345" cy="1081" rx="11" ry="13" fill="#111116" />
    <ellipse cx="405" cy="1081" rx="11" ry="13" fill="#111116" />
    <path d="M344 1124 Q380 1150 416 1123" fill="none" stroke="#242128" strokeWidth="8" strokeLinecap="round" />
    <path d="M300 1263 Q280 1304 258 1348 M473 1252 Q514 1266 532 1310" fill="none" stroke="#111319" strokeWidth="12" strokeLinecap="round" />
    <path d="M520 1301 Q532 1295 542 1304 L540 1322 L520 1327Z" fill="#D6B761" stroke="#54462F" strokeWidth="4" />
    <path d="M258 1348 Q315 1316 375 1351 L365 1370 L250 1372Z" fill="#F0BE5F" stroke="#594631" strokeWidth="7" />
    <path d="M515 1304 Q535 1277 555 1295 Q567 1316 545 1330Z" fill="#F0BE5F" stroke="#594631" strokeWidth="6" />
    <path d="M77 1568 L1005 1472" stroke="#E4D7BD" strokeWidth="10" opacity=".54" />
  </svg>
);

const BalconyFinal: React.FC<{ frame: number }> = ({ frame }) => {
  const pullBack = interpolate(frame, [0, 89], [1.035, 0.985], { easing: t.ease.inOut, ...clamp });
  const partyGlow = 0.55 + Math.sin(frame / 11) * 0.08;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
      <Defs />
      <rect width={W} height={H} fill="#101B30" />
      <CityBackdrop />
      <circle cx="221" cy="621" r="330" fill="url(#warm-light)" opacity={partyGlow * 0.33} />
      <circle cx="134" cy="408" r="168" fill="url(#warm-light)" opacity={partyGlow * 0.22} />
      <path d="M0 1056 Q226 1019 443 1049" fill="none" stroke="#E0D0AF" strokeWidth="13" opacity=".72" />
      <g fill="#FFD47A" opacity=".62">
        <circle cx="72" cy="766" r="8" /><circle cx="174" cy="732" r="6" /><circle cx="285" cy="786" r="9" />
        <circle cx="389" cy="744" r="7" /><circle cx="206" cy="872" r="6" />
      </g>
      <path d="M0 1228 L1080 1153 V1920 H0Z" fill="url(#balcony-floor)" />
      <path d="M0 1470 L1080 1378 M0 1713 L1080 1612" stroke="#222C3A" strokeWidth="8" opacity=".64" />
      <path d="M0 1918 L370 1224 M435 1920 L551 1215 M1080 1914 L664 1190" stroke="#B6B7B6" strokeWidth="7" opacity=".29" />
      <g transform={`scale(${pullBack})`}>
        <ellipse cx="517" cy="1592" rx="340" ry="38" fill="#111720" opacity=".35" />
        <path d="M249 1207 Q354 1168 460 1210 L460 1359 Q352 1394 249 1351Z" fill="#4B4137" stroke="#252627" strokeWidth="8" />
        <path d="M263 1355 L255 1534 M443 1352 L451 1534" stroke="#28282A" strokeWidth="20" />
        <path d="M501 1206 Q610 1169 719 1208 L719 1357 Q608 1392 501 1352Z" fill="#48433D" stroke="#252627" strokeWidth="8" />
        <path d="M516 1354 L508 1535 M700 1351 L710 1534" stroke="#28282A" strokeWidth="20" />
        <LuxuryAlex x={278} y={1001} scale={1.12} pose="sit" face="relaxed" watch frame={frame} />
        <JamieCel x={505} y={1003} scale={1.12} sit frame={frame} />
        <path d="M226 1396 L791 1357 L951 1432 L363 1481Z" fill="#674A35" stroke="#382D25" strokeWidth="9" />
        <path d="M373 1467 L358 1652 M824 1442 L846 1609" stroke="#392E25" strokeWidth="20" />
        <path d="M503 1358 L552 1296 L737 1284 L789 1351Z" fill="#A8794E" stroke="#614932" strokeWidth="7" />
        <path d="M511 1357 Q643 1325 776 1349 L796 1400 L488 1422Z" fill="#E0C18C" stroke="#624D38" strokeWidth="7" />
        <ellipse cx="642" cy="1377" rx="116" ry="37" fill="#C85439" stroke="#744127" strokeWidth="7" />
        <ellipse cx="642" cy="1373" rx="99" ry="29" fill="#F2D584" />
        <g fill="#A64332">
          <circle cx="588" cy="1366" r="8" /><circle cx="627" cy="1388" r="8" />
          <circle cx="670" cy="1363" r="9" /><circle cx="703" cy="1382" r="7" />
          <circle cx="601" cy="1386" r="6" /><circle cx="651" cy="1360" r="6" />
        </g>
        <g fill="#587344">
          <circle cx="624" cy="1364" r="4" /><circle cx="681" cy="1391" r="4" /><circle cx="572" cy="1378" r="4" />
        </g>
        <ellipse cx="413" cy="1416" rx="42" ry="14" fill="#F5EEE1" stroke="#5B4B3A" strokeWidth="5" />
        <ellipse cx="838" cy="1388" rx="42" ry="14" fill="#F5EEE1" stroke="#5B4B3A" strokeWidth="5" />
        <g transform="translate(811 1368) rotate(-13)">
          <path d="M0 12 Q22 0 45 12 L42 32 Q22 38 1 32Z" fill="#D5B45E" stroke="#463D2E" strokeWidth="4" />
          <circle cx="23" cy="21" r="8" fill="#263341" />
        </g>
      </g>
    </svg>
  );
};

export const BirthdayMillionaireClip5: React.FC = () => {
  const frame = useCurrentFrame();
  const walkout = interpolate(frame, [4, 60], [0, 1], {
    easing: t.ease.inOut,
    ...clamp,
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#121E32" }}>
      {frame < 60 ? <PartyRoom frame={299} walkout={walkout} /> : null}
      {frame >= 60 && frame < 90 ? (
        <BalconyArrival frame={frame - 60} />
      ) : null}
      {frame >= 90 && frame < 150 ? <Balcony frame={frame - 90} /> : null}
      {frame >= 150 && frame < 210 ? <BalconyClose frame={frame - 150} /> : null}
      {frame >= 210 ? <BalconyFinal frame={frame - 210} /> : null}
      <OpeningImage src="birthday/clip4-final-v4.png" frame={frame} />
    </AbsoluteFill>
  );
};
