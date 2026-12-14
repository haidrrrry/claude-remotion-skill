import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Alex, Jamie } from "./Characters";
import { birthdayTheme as t } from "./theme";

const WIDTH = 1080;
const HEIGHT = 1920;
const FRAMES = 300;
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const progress = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    easing: t.ease.out,
    ...clamp,
  });

const RoomDefs: React.FC = () => (
  <defs>
    <linearGradient id="room-wall" x2="0" y2="1">
      <stop stopColor="#F4E8D3" />
      <stop offset="1" stopColor="#DCC8A9" />
    </linearGradient>
    <linearGradient id="room-floor" x2="0" y2="1">
      <stop stopColor="#B88A5D" />
      <stop offset="1" stopColor="#795339" />
    </linearGradient>
    <linearGradient id="wood" x2="0.9" y2="1">
      <stop stopColor="#C28C5B" />
      <stop offset="1" stopColor="#815132" />
    </linearGradient>
    <linearGradient id="window-light" x2="1" y2="1">
      <stop stopColor="#FFE6A1" stopOpacity=".56" />
      <stop offset="1" stopColor="#FFCF73" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="screen-glow" x2="0" y2="1">
      <stop stopColor="#FFF1B6" />
      <stop offset="1" stopColor="#E9A731" />
    </linearGradient>
    <linearGradient id="mansion-stone" x2="0" y2="1">
      <stop stopColor="#F5E9D1" />
      <stop offset="1" stopColor="#C8B99D" />
    </linearGradient>
    <linearGradient id="car-paint" x2=".8" y2="1">
      <stop stopColor="#50545C" />
      <stop offset=".24" stopColor="#17191E" />
      <stop offset=".72" stopColor="#050609" />
      <stop offset="1" stopColor="#272A30" />
    </linearGradient>
    <radialGradient id="sun-glow">
      <stop stopColor="#FFF7D6" stopOpacity=".7" />
      <stop offset="1" stopColor="#FFDC88" stopOpacity="0" />
    </radialGradient>
    <pattern id="wall-grain" width="72" height="72" patternUnits="userSpaceOnUse">
      <path d="M0 17 H72 M0 54 H72" stroke="#BCA987" strokeWidth="1" opacity=".17" />
      <path d="M24 0 V72 M64 0 V72" stroke="#FFF7E5" strokeWidth="1" opacity=".18" />
    </pattern>
    <pattern id="stone-grain" width="100" height="80" patternUnits="userSpaceOnUse">
      <path d="M0 26 H100 M20 0 V26 M66 26 V80 M0 68 H66" fill="none" stroke="#A99C85" strokeWidth="2" opacity=".35" />
      <circle cx="19" cy="50" r="2" fill="#948875" opacity=".25" />
    </pattern>
    <filter id="soft-shadow" x="-.5" y="-.5" width="2" height="2">
      <feGaussianBlur stdDeviation="20" />
    </filter>
    <filter id="warm-bloom" x="-.5" y="-.5" width="2" height="2">
      <feGaussianBlur stdDeviation="12" />
    </filter>
  </defs>
);

const BedroomBase: React.FC<{ frame: number; wide?: boolean }> = ({ frame, wide = false }) => {
  const phoneBuzz = frame > 26 && frame < 88 ? Math.sin(frame * 1.8) * 5 : 0;
  return (
    <>
      <RoomDefs />
      <rect width={WIDTH} height="1390" fill="url(#room-wall)" />
      <rect width={WIDTH} height="1390" fill="url(#wall-grain)" />
      <path d="M0 1370 L1080 1280 V1920 H0Z" fill="url(#room-floor)" />
      <path d="M0 1434 L1080 1350 M0 1560 L1080 1474 M0 1713 L1080 1623 M0 1842 L1080 1752" stroke="#66462F" strokeWidth="5" opacity=".45" />
      <path d="M225 1389 L251 1920 M522 1363 L547 1920 M807 1337 L840 1920" stroke="#D6A879" strokeWidth="4" opacity=".38" />
      <rect x="0" y="0" width="1080" height="128" fill="#E5D4B7" />
      <path d="M0 129 L1080 129" stroke="#BBA889" strokeWidth="8" opacity=".5" />

      <g>
        <rect x="69" y="246" width="383" height="559" rx="8" fill="#6C4C38" />
        <rect x="91" y="267" width="339" height="517" fill="#9EC3CB" />
        <rect x="105" y="281" width="152" height="231" fill="#F7D88E" />
        <rect x="263" y="281" width="153" height="231" fill="#B7D0C5" />
        <rect x="105" y="523" width="152" height="245" fill="#F4C978" />
        <rect x="263" y="523" width="153" height="245" fill="#AAC5C1" />
        <path d="M260 275 V779 M99 518 H422" stroke="#F0E4CC" strokeWidth="15" />
        <path d="M59 223 Q121 247 113 812 L53 832Z M455 229 Q392 250 402 811 L472 828Z" fill="#7B6C7A" />
        <path d="M60 226 Q123 248 114 806 M455 230 Q391 254 401 807" fill="none" stroke="#BCA6B7" strokeWidth="13" opacity=".55" />
        <path d="M456 348 L760 916 L271 1095Z" fill="url(#window-light)" />
        <ellipse cx="227" cy="613" rx="310" ry="265" fill="url(#sun-glow)" opacity=".34" />
        <rect x="216" y="260" width="8" height="530" fill="#D9C9AF" opacity=".8" />
      </g>
      <g>
        <path d="M858 295 L1024 280 L1025 910 L858 923Z" fill="#805739" stroke="#62442D" strokeWidth="10" />
        <path d="M878 319 L1004 308 L1005 876 L878 887Z" fill="#A8794E" stroke="#D2A271" strokeWidth="7" />
        <path d="M893 342 L989 334 L990 536 L893 545Z M893 574 L990 566 L991 850 L893 858Z" fill="none" stroke="#855A3B" strokeWidth="8" />
        <circle cx="984" cy="602" r="11" fill="#E5C17A" stroke="#49382B" strokeWidth="4" />
      </g>

      <g>
        <path d="M548 1015 L1045 983 L1042 1076 L548 1108Z" fill="url(#wood)" stroke="#63422D" strokeWidth="8" />
        <path d="M575 1090 L609 1090 L603 1402 L567 1402Z M988 1068 L1022 1068 L1030 1370 L994 1370Z" fill="#70492F" />
        <path d="M551 1127 L1039 1097 L1037 1268 L552 1298Z" fill="#91613D" stroke="#63422D" strokeWidth="6" />
        <rect x="625" y="1190" width="358" height="82" rx="8" fill="#755037" />
        <circle cx="795" cy="1232" r="8" fill="#D4AE72" />
        <path d="M585 1033 L1030 1004" stroke="#D6A676" strokeWidth="8" opacity=".65" />

        <rect x="614" y="814" width="239" height="164" rx="12" fill="#25252A" stroke="#51453B" strokeWidth="12" />
        <rect x="628" y="828" width="211" height="135" rx="5" fill="#172B31" />
        <rect x="640" y="842" width="87" height="99" rx="6" fill="#22383D" />
        <path d="M651 853 V865 M646 860 L651 865 L656 860" fill="none" stroke="#D8F3DE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M648 923 H718 M648 901 H718 M648 879 H718 M648 857 H718" stroke="#9AA9A4" strokeWidth="2" opacity=".34" />
        <path d="M657 921 V902 M674 921 V891 M691 921 V874 M708 921 V855" stroke="#57BA83" strokeWidth="10" strokeLinecap="round" />
        <rect x="737" y="842" width="90" height="99" rx="6" fill="#22383D" />
        <circle cx="812" cy="854" r="10" fill="#E8AA37" stroke="#FFE39A" strokeWidth="3" />
        <path d="M812 848 V860 M808 854 H816" stroke="#FFF0B1" strokeWidth="2" strokeLinecap="round" />
        <path d="M745 923 H819 M745 901 H819 M745 879 H819 M745 857 H819" stroke="#9AA9A4" strokeWidth="2" opacity=".34" />
        <path d="M750 914 L765 903 L781 897 L797 876 L812 858" fill="none" stroke="#F2BD48" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M711 978 L773 978 L760 1017 L724 1017Z" fill="#383638" />
        <path d="M691 1019 H796" stroke="#3B3430" strokeWidth="9" strokeLinecap="round" />

        <g transform="translate(857 904)">
          <ellipse cx="64" cy="83" rx="72" ry="15" fill="#422D20" opacity=".25" />
          <path d="M10 44 Q63 30 119 44 L113 89 Q64 101 14 88Z" fill="#EFCCA0" stroke="#6D4730" strokeWidth="5" />
          <path d="M12 61 Q64 72 117 61 L114 98 Q62 111 15 98Z" fill="#FFF2D6" stroke="#6D4730" strokeWidth="5" />
          <path d="M14 83 Q64 94 115 83 L113 119 Q62 131 17 119Z" fill="#E9B6A1" stroke="#6D4730" strokeWidth="5" />
          <path d="M10 43 Q62 30 119 43" fill="none" stroke="#FFF4D8" strokeWidth="7" />
          <path d="M63 27 V6 M88 28 V8" stroke="#C94034" strokeWidth="5" strokeLinecap="round" />
          <path d="M58 14 Q63 -2 69 14 M83 16 Q88 1 94 16" fill="#FFD35B" />
          <circle cx="63" cy="6" r="4" fill="#FFE89B" />
          <circle cx="88" cy="8" r="4" fill="#FFE89B" />
        </g>
        <g transform={`translate(${941 + phoneBuzz} 952) rotate(${phoneBuzz * 1.1})`}>
          <rect x="0" y="0" width="61" height="104" rx="12" fill="#17181D" stroke="#38383B" strokeWidth="5" />
          <rect x="6" y="12" width="49" height="78" rx="6" fill="#26353A" />
          <circle cx="30" cy="50" r="13" fill="#F4BC43" />
          <path d="M20 60 L29 46 L36 54 L45 40" fill="none" stroke="#FFF2C0" strokeWidth="4" />
          <circle cx="30" cy="98" r="3" fill="#9FA1A4" />
        </g>
      </g>

      <g>
        <path d="M35 1260 L742 1260 L742 1516 L35 1516Z" fill="#674833" stroke="#463326" strokeWidth="10" />
        <path d="M50 1282 L726 1282 L726 1438 L50 1438Z" fill="#EFE4D1" />
        <path d="M50 1381 Q270 1331 726 1380 L726 1512 L50 1512Z" fill="#D8C6AE" />
        <path d="M67 1334 Q121 1296 207 1324 L216 1395 L65 1393Z" fill="#F8F3E9" stroke="#C4B39A" strokeWidth="5" />
        <path d="M262 1384 Q402 1357 563 1382" fill="none" stroke="#B2A18C" strokeWidth="5" opacity=".55" />
        <path d="M70 1510 L84 1706 L135 1706 L144 1510 M639 1510 L649 1706 L701 1706 L711 1510" fill="#6E4A31" />
        <path d="M39 1240 L754 1240 L754 1290 L39 1290Z" fill="url(#wood)" stroke="#463326" strokeWidth="8" />
        <rect x="22" y="1170" width="725" height="102" rx="16" fill="#77553D" stroke="#463326" strokeWidth="9" />
        <rect x="44" y="1190" width="680" height="62" rx="12" fill="#8A6549" />
      </g>

      <g transform="translate(94 1748)">
        <ellipse cx="77" cy="38" rx="73" ry="14" fill="#33251D" opacity=".24" />
        <path d="M12 31 Q42 0 95 18 L134 39 Q141 53 119 58 L31 58 Q3 54 12 31Z" fill="#E9E0D0" stroke="#332B29" strokeWidth="6" />
        <path d="M31 33 L56 24 M49 38 L76 28 M70 43 L96 33" stroke="#32313A" strokeWidth="5" />
        <path d="M164 39 Q191 8 246 23 L279 42 Q281 57 258 60 L177 59 Q155 55 164 39Z" fill="#E9E0D0" stroke="#332B29" strokeWidth="6" />
        <path d="M187 39 L213 29 M207 44 L234 34 M228 48 L253 39" stroke="#32313A" strokeWidth="5" />
      </g>

      {wide ? (
        <g opacity=".56">
          <path d="M0 1100 Q280 1000 536 1087" fill="none" stroke="#F7E5C5" strokeWidth="8" />
          <path d="M44 1071 Q330 1003 538 1054" fill="none" stroke="#F7E5C5" strokeWidth="4" />
        </g>
      ) : null}
    </>
  );
};

const BirdsEyeBedroom: React.FC<{ frame: number }> = ({ frame }) => {
  const awake = progress(frame, 42, 70);
  const sunrise = progress(frame, 0, 78);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <RoomDefs />
      <rect width={WIDTH} height={HEIGHT} fill="#C5A27A" />
      <path d="M0 0 H1080 V1920 H0Z" fill="url(#room-floor)" />
      <path d="M0 245 L1080 190 M0 510 L1080 453 M0 793 L1080 735 M0 1080 L1080 1023 M0 1370 L1080 1314 M0 1654 L1080 1595" stroke="#66462F" strokeWidth="6" opacity=".34" />
      <path d="M173 0 L202 1920 M492 0 L520 1920 M811 0 L842 1920" stroke="#D6A879" strokeWidth="4" opacity=".25" />
      <path d="M0 0 H1080 V198 H0Z" fill="#E5D4B7" />
      <path d="M0 190 H1080" stroke="#BBA889" strokeWidth="9" opacity=".55" />
      <g>
        <rect x="95" y="46" width="440" height="126" rx="8" fill="#6C4C38" />
        <rect x="111" y="61" width="408" height="95" fill="#A8C7C4" />
        <path d="M312 61 V156 M111 109 H519" stroke="#F0E4CC" strokeWidth="10" />
        <path d="M110 160 L605 378 L105 520Z" fill="url(#window-light)" opacity=".85" />
      </g>
      <g>
        <path d="M719 223 L1003 239 L989 631 L704 613Z" fill="#805739" stroke="#62442D" strokeWidth="10" />
        <path d="M743 254 L979 267 L968 589 L731 576Z" fill="url(#wood)" stroke="#D2A271" strokeWidth="7" />
        <rect x="758" y="279" width="201" height="140" rx="10" fill="#25252A" stroke="#51453B" strokeWidth="8" />
        <rect x="772" y="293" width="173" height="112" rx="5" fill="#172B31" />
        <path d="M788 308 V324 M782 318 L788 324 L794 318" fill="none" stroke="#D8F3DE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="918" cy="307" r="11" fill="#E8AA37" stroke="#FFE39A" strokeWidth="3" />
        <path d="M918 301 V313 M914 307 H922" stroke="#FFF0B1" strokeWidth="2" strokeLinecap="round" />
        <path d="M788 385 H927 M788 365 H927 M788 345 H927 M788 325 H927" stroke="#839395" strokeWidth="3" opacity=".38" />
        <path d="M799 380 V364 M823 380 V350 M847 380 V338 M871 380 V327 M895 380 V313" stroke="#56B984" strokeWidth="11" strokeLinecap="round" />
        <path d="M792 372 L824 358 L850 351 L878 329 L911 314" fill="none" stroke="#F4C14B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M841 430 L883 430 L873 458 L850 458Z" fill="#383638" />
        <path d="M825 462 H900" stroke="#3B3430" strokeWidth="7" strokeLinecap="round" />
        <rect x="901" y="463" width="56" height="69" rx="9" fill="#17181D" stroke="#38383B" strokeWidth="4" />
        <circle cx="929" cy="493" r="13" fill="#F4BC43" />
        <path d="M919 499 L928 487 L934 494 L941 482" fill="none" stroke="#FFF2C0" strokeWidth="3" />
        <g transform="translate(735 470)">
          <path d="M9 35 Q56 24 105 35 L100 74 Q55 83 13 74Z" fill="#EFCCA0" stroke="#6D4730" strokeWidth="4" />
          <path d="M11 54 Q56 63 103 54 L100 85 Q55 94 13 85Z" fill="#FFF2D6" stroke="#6D4730" strokeWidth="4" />
          <path d="M55 24 V4 M77 25 V7" stroke="#C94034" strokeWidth="4" strokeLinecap="round" />
          <circle cx="55" cy="5" r="4" fill="#FFE89B" />
          <circle cx="77" cy="7" r="4" fill="#FFE89B" />
        </g>
      </g>
      <g>
        <rect x="103" y="524" width="620" height="1210" rx="27" fill="#674833" stroke="#463326" strokeWidth="12" />
        <rect x="126" y="546" width="574" height="1166" rx="20" fill="#EFE4D1" />
        <rect x="153" y="590" width="258" height="155" rx="28" fill="#F8F3E9" stroke="#C4B39A" strokeWidth="7" />
        <path d="M167 702 Q258 653 397 698" fill="none" stroke="#C4B39A" strokeWidth="5" opacity=".55" />
        <rect x="122" y="778" width="582" height="898" rx="22" fill="#D8C6AE" />
        <path d="M138 819 Q405 748 690 815 L690 1607 L138 1607Z" fill="#E8DCC8" stroke="#B3A28B" strokeWidth="5" />
        <path d="M153 849 Q407 793 675 842" fill="none" stroke="#C7B79E" strokeWidth="5" opacity=".56" />
        <path d="M134 1665 L153 1774 L209 1774 L220 1665 M602 1665 L614 1774 L670 1774 L685 1665" fill="#6E4A31" />
      </g>
      <g transform={`translate(0 ${-awake * 20})`}>
        <path d="M364 778 Q410 750 460 779 L495 905 Q414 936 330 906Z" fill="#E65C3E" stroke="#242128" strokeWidth="8" strokeLinejoin="round" />
        <path d={`M365 807 Q310 815 270 ${898 - awake * 170} M460 808 Q518 815 562 ${894 - awake * 170}`} fill="none" stroke="#242128" strokeWidth="8" strokeLinecap="round" />
        <path d={`M270 ${898 - awake * 170} L284 ${906 - awake * 170} M562 ${894 - awake * 170} L548 ${903 - awake * 170}`} stroke="#FFFDF8" strokeWidth="13" strokeLinecap="round" />
        <path d="M346 900 L341 1000 M477 900 L484 1000" stroke="#242128" strokeWidth="11" strokeLinecap="round" />
        <g transform={`translate(0 ${Math.sin(frame / 10) * 2})`}>
          <circle cx="413" cy="757" r="76" fill="#FFFDF8" stroke="#242128" strokeWidth="11" />
          <path d="M339 756 Q337 702 371 682 L389 664 L393 682 L418 669 L415 686 Q452 676 480 704 L479 745 L463 731 L448 710 L430 728 L416 707 L390 730 L369 711 L347 757Z" fill="#111116" stroke="#242128" strokeWidth="7" strokeLinejoin="round" />
          {awake < 0.5 ? (
            <path d="M382 766 Q391 773 400 766 M427 766 Q436 773 445 766" fill="none" stroke="#242128" strokeWidth="6" strokeLinecap="round" />
          ) : (
            <g opacity={awake}>
              <ellipse cx="390" cy="763" rx="7" ry="10" fill="#111116" />
              <ellipse cx="436" cy="763" rx="7" ry="10" fill="#111116" />
              <path d="M393 793 Q413 809 435 792" fill="none" stroke="#242128" strokeWidth="6" strokeLinecap="round" />
              <path d="M372 728 Q390 715 405 727 M421 727 Q438 714 455 728" fill="none" stroke="#242128" strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
      <path d="M54 0 H540 L610 194 L0 429Z" fill="url(#sun-glow)" opacity={sunrise * .47} />
      <rect width={WIDTH} height={HEIGHT} fill="#F5C45A" opacity={sunrise * .045} />
    </svg>
  );
};

const WalkToComputer: React.FC<{ frame: number }> = ({ frame }) => {
  const walk = progress(frame, 0, 72);
  const look = progress(frame, 38, 70);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <RoomDefs />
      <BedroomBase frame={299} />
      <Alex
        x={215 + walk * 205}
        y={1206}
        scale={1.48}
        face={frame > 61 ? "excited" : "curious"}
        look={look}
        turn={look * .25}
        frame={frame}
        walking={walk < .98}
      />
    </svg>
  );
};

const DashboardCloseup: React.FC<{ frame: number }> = ({ frame }) => (
  <svg viewBox="480 680 500 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <RoomDefs />
    <BedroomBase frame={299} />
    <circle cx="741" cy="896" r="190" fill="#F8C956" opacity=".19" filter="url(#warm-bloom)" />
    <Alex x={405} y={1215} scale={1.45} face={frame > 190 ? "excited" : "surprised"} look={.3} frame={frame} />
  </svg>
);

const ComputerHero: React.FC<{ frame: number }> = ({ frame }) => (
  <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
    <RoomDefs />
    <BedroomBase frame={299} />
    <ellipse cx="682" cy="1604" rx="170" ry="25" fill="#30231B" opacity=".24" filter="url(#soft-shadow)" />
    <Alex x={420} y={1206} scale={1.48} face="excited" look={0.55} frame={0} />
    <path d="M585 1340 L600 1322 M589 1357 L611 1349 M759 1345 L773 1350" stroke="#F5D477" strokeWidth="8" strokeLinecap="round" opacity=".82" />
  </svg>
);

const PhoneCloseup: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const lift = progress(frame, 103, 137);
  const coinScale = spring({ frame: frame - Math.round(fps * 4.77), fps, config: t.spring.bouncy });
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <RoomDefs />
      <rect width={WIDTH} height={HEIGHT} fill="#C5A27A" />
      <rect width={WIDTH} height="1320" fill="#E8D7B8" />
      <path d="M0 0 H1080 V520 L0 980Z" fill="#F1E2C8" opacity=".7" />
      <path d="M0 1080 L1080 870 V1920 H0Z" fill="url(#room-floor)" />
      <ellipse cx="512" cy="1530" rx="388" ry="86" fill="#30231B" opacity=".24" filter="url(#soft-shadow)" />
      <g transform="translate(45 1260) scale(1.7)">
        <ellipse cx="64" cy="92" rx="70" ry="16" fill="#3C2A1C" opacity=".2" />
        <path d="M10 43 Q64 30 119 43 L115 83 Q64 95 13 83Z" fill="#FFF1D6" stroke="#6D4730" strokeWidth="5" />
        <path d="M14 76 Q64 89 116 76 L113 108 Q64 120 17 108Z" fill="#E9B6A1" stroke="#6D4730" strokeWidth="5" />
        <path d="M11 44 Q64 31 119 44" fill="none" stroke="#FFF9E8" strokeWidth="6" />
        <path d="M63 28 V8 M88 28 V9" stroke="#C94034" strokeWidth="5" strokeLinecap="round" />
        <path d="M58 14 Q63 -2 69 14 M83 15 Q88 1 94 15" fill="#FFD35B" />
      </g>
      <path d="M845 190 L1050 260 L1080 1120 L850 1050Z" fill="#756777" opacity=".38" />
      <g transform={`translate(${Math.round(250 - lift * 36)} ${Math.round(275 - lift * 295)}) rotate(-7)`}>
        <rect x="0" y="0" width="596" height="1242" rx="71" fill="#14171C" stroke="#37383D" strokeWidth="16" />
        <rect x="29" y="43" width="538" height="1151" rx="48" fill="#243238" />
        <rect x="207" y="12" width="173" height="22" rx="11" fill="#0B0D10" />
        <circle cx="293" cy="1145" r="18" fill="#51545A" />
        <rect x="48" y="94" width="500" height="159" rx="28" fill="#34454A" />
        <circle cx="123" cy="174" r="52" fill="#E7C893" />
        <g transform="translate(75 129) scale(.92)">
          <Jamie x={0} y={0} scale={1.55} />
        </g>
        <path d="M196 151 H478 M196 184 H427 M196 216 H465" stroke="#CAD0C5" strokeWidth="14" strokeLinecap="round" opacity=".76" />
        <rect x="65" y="295" width="468" height="550" rx="36" fill="#1C292C" />
        <circle cx="300" cy="465" r="127" fill="url(#screen-glow)" />
        <circle cx="300" cy="465" r={Math.max(0, 52 * coinScale)} fill="#E7A82C" stroke="#FFE4A0" strokeWidth="10" />
        <path d="M285 417 Q314 409 324 429 L302 465 L325 465 L325 482 L307 482 L307 507 L291 507 L291 482 L273 482 L273 465 L292 465 L274 437 Q277 422 285 417Z" fill="#FFF2C5" transform={`scale(${Math.max(0, coinScale)}, ${Math.max(0, coinScale)}) translate(${300 * (1 - coinScale)}, ${465 * (1 - coinScale)})`} />
        <path d="M111 749 L186 683 L253 721 L342 621 L419 659 L493 555" fill="none" stroke="#FFD263" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M462 555 H493 V588" fill="none" stroke="#FFD263" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M112 782 H492" stroke="#87989A" strokeWidth="5" opacity=".6" />
        <circle cx="170" cy="796" r="18" fill="#F3BF46" />
        <circle cx="276" cy="796" r="18" fill="#F3BF46" />
        <circle cx="391" cy="796" r="18" fill="#F3BF46" />
        <rect x="49" y="890" width="496" height="276" rx="24" fill="#26393D" />
        <path d="M106 1114 L183 1058 L249 1087 L341 986 L418 1021 L491 933" fill="none" stroke="#F2B844" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(417 926)">
          <circle cx="47" cy="47" r="52" fill="#FFE39A" opacity=".45" filter="url(#warm-bloom)" />
          <circle cx="47" cy="47" r="35" fill="#F2B53C" stroke="#FFE59E" strokeWidth="6" />
          <path d="M42 25 Q59 23 62 35 L49 47 H64 V57 H51 V70 H41 V57 H29 V47 H42 L31 34 Q33 26 42 25Z" fill="#FFF3C7" />
        </g>
      </g>
      <g transform={`translate(${Math.round(555 - lift * 55)} ${Math.round(1632 - lift * 630)})`}>
        <path d="M0 245 Q-3 116 67 11 L106 20 Q86 116 115 252Z" fill="#E65C3E" />
        <path d="M60 22 Q83 41 104 66" fill="none" stroke="#242128" strokeWidth="11" strokeLinecap="round" />
        <path d="M106 22 Q125 0 146 16 Q159 30 141 48 L111 62" fill="#FFFDF8" stroke="#242128" strokeWidth="7" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

const ReactionCloseup: React.FC<{ frame: number }> = ({ frame }) => {
  const surprise = progress(frame, 184, 209);
  const headTilt = interpolate(frame, [210, 232], [0, -5], {
    easing: t.ease.inOut,
    ...clamp,
  });
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <defs>
        <linearGradient id="reaction-bg" x2="0" y2="1">
          <stop stopColor="#D4C1A3" />
          <stop offset="1" stopColor="#8B6B4E" />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="url(#reaction-bg)" />
      <circle cx="135" cy="265" r="250" fill="#FFF0CF" opacity=".45" />
      <path d="M0 1330 L1080 1250 V1920 H0Z" fill="#704E35" opacity=".5" />
      <g transform={`translate(540 880) rotate(${headTilt}) scale(1.82)`}>
        <path d="M-284 520 Q-230 385 -115 359 L0 386 L126 352 Q242 384 294 520Z" fill="#E65C3E" stroke="#242128" strokeWidth="14" />
        <circle cx="0" cy="-32" r="294" fill="#FFFDF8" stroke="#242128" strokeWidth="15" />
        <path d="M-293 -38 Q-300 -246 -121 -311 L-49 -365 L-35 -322 L52 -367 L34 -311 Q202 -320 292 -203 L278 -56 L224 -100 L183 -188 L102 -115 L50 -202 L-53 -118 L-144 -189 L-240 -71Z" fill="#111116" stroke="#242128" strokeWidth="11" strokeLinejoin="round" />
        <ellipse cx="-104" cy="-35" rx="34" ry={10 + surprise * 31} fill="#111116" />
        <ellipse cx="73" cy="-35" rx="34" ry={10 + surprise * 31} fill="#111116" />
        <path d={`M-171 -126 Q-119 ${-181 - surprise * 22} -68 -124`} fill="none" stroke="#242128" strokeWidth="17" strokeLinecap="round" />
        <path d={`M36 -124 Q93 ${-183 - surprise * 24} 145 -128`} fill="none" stroke="#242128" strokeWidth="17" strokeLinecap="round" />
        <ellipse cx="-19" cy={121 + surprise * 21} rx={24 + surprise * 21} ry={23 + surprise * 32} fill="#3B2730" />
      </g>
      <g transform={`translate(${750 - surprise * 90} ${1402 + surprise * 30}) rotate(-18)`}>
        <rect width="226" height="390" rx="29" fill="#17191F" stroke="#3C3D42" strokeWidth="12" />
        <rect x="17" y="25" width="192" height="336" rx="15" fill="#25353A" />
        <circle cx="113" cy="180" r="70" fill="#F1B942" />
        <circle cx="113" cy="180" r="31" fill="#FFE6A2" />
      </g>
      <path d="M120 1590 Q230 1530 346 1588" fill="none" stroke="#FFF4D8" strokeWidth="13" opacity=".6" />
    </svg>
  );
};

const RoomHero: React.FC<{ frame: number; action?: number; exit?: number }> = ({ frame, action = 0, exit = 0 }) => {
  const phoneGlow = .3 + Math.sin(frame / 8) * .06;
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <g transform={`translate(${-exit * 470} 0)`}>
        <BedroomBase frame={299} />
        <ellipse cx="462" cy="1614" rx="185" ry="27" fill="#30231B" opacity=".24" filter="url(#soft-shadow)" />
        <Alex x={215} y={1206} scale={1.48} face="excited" phone look={action} turn={action * .12} frame={frame} />
        <circle cx="470" cy="1410" r="66" fill="#F9C456" opacity={phoneGlow * .55} filter="url(#warm-bloom)" />
        <path d="M470 1346 L470 1365 M470 1455 L470 1474 M406 1410 L425 1410 M515 1410 L534 1410" stroke="#FFE48C" strokeWidth="7" strokeLinecap="round" opacity=".84" />
      </g>
    </svg>
  );
};

const RoomToMansion: React.FC<{ frame: number }> = ({ frame }) => {
  const walk = progress(frame, 31, 78);
  const action = progress(frame, 4, 28);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <RoomDefs />
      <BedroomBase frame={299} />
      <ellipse cx="682" cy="1604" rx="170" ry="25" fill="#30231B" opacity=".24" filter="url(#soft-shadow)" />
      <Alex
        x={420 + walk * 150}
        y={1206}
        scale={1.48}
        face="excited"
        look={0.55 - action * .25}
        turn={action * .15 + walk * .35}
        frame={frame}
        walking={walk > 0.1 && walk < .98}
      />
      <path d="M585 1340 L600 1322 M589 1357 L611 1349 M759 1345 L773 1350" stroke="#F5D477" strokeWidth="8" strokeLinecap="round" opacity=".82" />
      <rect width={WIDTH} height={HEIGHT} fill="#F5C45A" opacity={progress(frame, 80, 89) * .13} />
    </svg>
  );
};

const MansionBackground: React.FC<{ frame: number; tilt?: boolean }> = ({ frame, tilt = false }) => {
  const moveY = tilt
    ? interpolate(frame, [0, 90], [70, -68], { easing: t.ease.inOut, ...clamp })
    : 0;
  return (
    <>
      <RoomDefs />
      <rect width={WIDTH} height={HEIGHT} fill="#E8BD75" />
      <circle cx="872" cy="298" r="270" fill="url(#sun-glow)" />
      <path d="M0 0 H1080 V1100 L0 1270Z" fill="#F5D79C" />
      <path d="M0 941 Q250 815 513 933 Q803 793 1080 907 V1427 L0 1500Z" fill="#82906C" />
      <path d="M0 1160 Q273 1074 541 1142 Q847 1063 1080 1134 V1920 H0Z" fill="#697955" />
      <g transform={`translate(0 ${moveY})`}>
        <path d="M34 783 H1002 L1056 828 V1286 H34Z" fill="url(#mansion-stone)" stroke="#9D927F" strokeWidth="9" />
        <path d="M34 783 H1002 L1056 828 H34Z" fill="url(#stone-grain)" opacity=".42" />
        <path d="M1002 783 L1056 828 V1286 L1002 1248Z" fill="#B7A98F" stroke="#9D927F" strokeWidth="7" />
        <path d="M18 751 H1002 L1056 798 H18Z" fill="#E4D7BF" stroke="#AFA18C" strokeWidth="9" />
        <path d="M164 478 H814 L866 520 V816 H164Z" fill="url(#mansion-stone)" stroke="#9D927F" strokeWidth="9" />
        <path d="M164 478 H814 L866 520 H164Z" fill="url(#stone-grain)" opacity=".42" />
        <path d="M146 447 H814 L866 491 H146Z" fill="#EFE3CD" stroke="#AFA18C" strokeWidth="9" />

        <rect x="205" y="541" width="270" height="197" fill="#34434A" stroke="#A6967F" strokeWidth="13" />
        <rect x="222" y="558" width="236" height="163" fill="#89A8A8" />
        <rect x="510" y="541" width="300" height="197" fill="#34434A" stroke="#A6967F" strokeWidth="13" />
        <rect x="527" y="558" width="266" height="163" fill="#91B0AF" />
        <path d="M338 558 V721 M660 558 V721" stroke="#EDE0C7" strokeWidth="12" />
        <path d="M222 652 H458 M527 652 H793" stroke="#EDE0C7" strokeWidth="10" />

        <rect x="276" y="843" width="510" height="299" fill="#34434A" stroke="#A6967F" strokeWidth="15" />
        <rect x="293" y="860" width="476" height="265" fill="#87A7A8" />
        <path d="M452 851 V1134 M625 851 V1134 M293 995 H769" stroke="#EDE0C7" strokeWidth="13" />
        <path d="M70 820 H235 V1160 H70Z" fill="#D9CBAF" stroke="#AFA18C" strokeWidth="8" />
        <path d="M827 836 H978 V1165 H827Z" fill="#D5C7AB" stroke="#AFA18C" strokeWidth="8" />
        <path d="M34 1185 H1002 V1270 H34Z" fill="#C2B398" />
        <path d="M34 1185 H1002 V1270 H34Z" fill="url(#stone-grain)" opacity=".55" />
      </g>
      <path d="M0 1320 Q270 1232 554 1320 Q852 1223 1080 1270 V1920 H0Z" fill="#C2B387" />
      <path d="M0 1405 L1080 1332 M0 1566 L1080 1502 M0 1774 L1080 1706" stroke="#8E8267" strokeWidth="7" opacity=".54" />
      <path d="M330 1920 L540 1330 M704 1920 L615 1330 M0 1910 L540 1330 M1080 1880 L615 1330" stroke="#E4D6B6" strokeWidth="6" opacity=".48" />

      <g>
        <path d="M55 1090 Q90 949 157 1114 Q122 1162 55 1090Z" fill="#52734C" />
        <path d="M72 1140 Q179 957 205 1140 Q156 1202 72 1140Z" fill="#66845B" />
        <path d="M864 1123 Q933 923 1005 1125 Q949 1195 864 1123Z" fill="#597B4F" />
        <path d="M906 1144 Q1044 927 1075 1144 Q1000 1212 906 1144Z" fill="#6D8959" />
        <g transform="translate(86 1220)">
          <ellipse cx="92" cy="91" rx="94" ry="24" fill="#4B5743" opacity=".24" />
          <ellipse cx="92" cy="81" rx="74" ry="22" fill="#B5C9BA" stroke="#777A69" strokeWidth="6" />
          <path d="M48 77 Q47 14 92 0 Q137 14 136 77Z" fill="#C8D3C7" stroke="#777A69" strokeWidth="6" />
          <circle cx="92" cy="6" r="24" fill="#DCE8DC" stroke="#777A69" strokeWidth="5" />
          <path d="M92 -18 V-53 M77 -15 L59 -39 M107 -15 L126 -39" stroke="#EAF8F2" strokeWidth="7" strokeLinecap="round" />
          <path d="M65 36 Q92 51 119 36" fill="none" stroke="#EEF7EA" strokeWidth="7" />
        </g>
      </g>
    </>
  );
};

const MansionReveal: React.FC<{ frame: number }> = ({ frame }) => {
  const look = progress(frame, 98, 167);
  const entrance = progress(frame, 91, 111);
  const bob = Math.sin(frame / 15) * 3;
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <MansionBackground frame={frame - 90} tilt />
      <path d="M0 1240 Q220 1150 400 1230 V1548 H0Z" fill="#5C764D" />
      <MansionFountain x={782} y={1157} scale={0.78} />
      <g opacity={entrance} transform={`translate(${25 * (1 - entrance)} ${bob})`}>
        <Alex x={268} y={1235} scale={1.18} face="surprised" look={look} frame={frame} />
      </g>
      <path d="M0 1460 Q330 1362 565 1444 L1080 1359" fill="none" stroke="#F2D18F" strokeWidth="9" opacity=".54" />
    </svg>
  );
};

const MansionFountain: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="108" cy="188" rx="113" ry="24" fill="#43483D" opacity=".27" />
    <path d="M87 116 L129 116 L142 177 L74 177Z" fill="#C8D1C9" stroke="#737A71" strokeWidth="7" />
    <path d="M41 103 Q109 125 177 103 L162 151 Q109 175 55 151Z" fill="#B5C9C4" stroke="#737A71" strokeWidth="8" />
    <ellipse cx="109" cy="103" rx="69" ry="22" fill="#E0E7D7" stroke="#737A71" strokeWidth="8" />
    <ellipse cx="109" cy="104" rx="54" ry="12" fill="#91BDBA" />
    <path d="M109 99 Q85 70 105 27 M109 99 Q137 65 116 14 M109 99 Q70 79 82 48" fill="none" stroke="#C9ECE8" strokeWidth="8" strokeLinecap="round" />
    <circle cx="106" cy="24" r="7" fill="#D9F1E9" />
    <circle cx="118" cy="13" r="7" fill="#D9F1E9" />
    <circle cx="82" cy="47" r="6" fill="#D9F1E9" />
  </g>
);

const FrontSupercar: React.FC<{
  x: number;
  y: number;
  scale: number;
  paint: string;
  accent: string;
}> = ({ x, y, scale, paint, accent }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="260" cy="393" rx="246" ry="28" fill="#080B10" opacity=".5" />
    <path d="M58 242 Q63 191 103 162 L154 118 Q188 80 260 77 Q332 80 366 118 L417 162 Q457 191 462 242 L484 310 Q477 359 433 372 H87 Q43 359 36 310Z" fill="#11161C" stroke="#080A0E" strokeWidth="12" />
    <path d="M44 255 Q27 271 34 333 L84 345 L112 277Z M476 255 Q493 271 486 333 L436 345 L408 277Z" fill="#090C10" stroke="#05070A" strokeWidth="9" />
    <path d="M155 150 L190 103 Q260 84 330 103 L365 150 L350 201 H170Z" fill="#54717D" stroke="#202832" strokeWidth="11" />
    <path d="M260 91 V197 M169 155 H351" stroke="#27343D" strokeWidth="8" />
    <path d="M89 224 L147 203 L178 221 L144 240 L82 245Z M431 224 L373 203 L342 221 L376 240 L438 245Z" fill="#F4E8C7" stroke={accent} strokeWidth="7" strokeLinejoin="round" />
    <path d="M77 259 Q154 236 210 241 L260 253 L310 241 Q366 236 443 259 L425 316 Q357 336 260 335 Q163 336 95 316Z" fill={paint} stroke="#080A0E" strokeWidth="9" />
    <path d="M203 253 L317 253 L343 314 Q301 326 260 326 Q219 326 177 314Z" fill="#171C22" stroke="#080A0E" strokeWidth="8" />
    <path d="M219 267 H301 M207 282 H313 M198 297 H322" stroke="#66727A" strokeWidth="6" strokeLinecap="round" />
    <path d="M98 272 L148 255 L169 266 L149 291 L96 300Z M422 272 L372 255 L351 266 L371 291 L424 300Z" fill="#10151B" stroke="#07090D" strokeWidth="7" />
    <path d="M115 318 Q140 302 169 311 L163 345 H109Z M405 318 Q380 302 351 311 L357 345 H411Z" fill={accent} opacity=".95" />
    <path d="M131 355 H389" stroke="#080A0E" strokeWidth="12" strokeLinecap="round" />
    <path d="M184 227 Q260 213 336 227 M170 180 Q260 193 350 180" fill="none" stroke="#FFFFFF" strokeWidth="6" opacity=".28" />
    <path d="M125 182 L153 169 M395 182 L367 169" stroke="#11161C" strokeWidth="14" strokeLinecap="round" />
  </g>
);

export const GarageReveal: React.FC<{ frame: number; character: React.ReactNode }> = ({
  frame,
  character,
}) => {
  const awe = progress(frame, 4, 42);
  const cameraLift = interpolate(awe, [0, 1], [26, 0]);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <defs>
        <linearGradient id="garage-wall" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#58646E" />
          <stop offset="1" stopColor="#202A33" />
        </linearGradient>
        <linearGradient id="garage-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#64717A" />
          <stop offset="1" stopColor="#252D33" />
        </linearGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="#202830" />
      <path d="M0 0 H1080 V215 H0Z" fill="#161D24" />
      <path d="M0 215 H1080 V1080 H0Z" fill="url(#garage-wall)" />
      <path d="M74 285 H1006 V892 H74Z" fill="#17222B" stroke="#98A3A6" strokeWidth="18" />
      <path d="M101 312 H979 V866 H101Z" fill="#28404C" />
      <path d="M101 727 L196 652 L287 694 L385 571 L478 639 L570 535 L661 617 L770 488 L979 620 V866 H101Z" fill="#1D303C" />
      <path d="M101 770 L214 720 L311 755 L421 659 L531 716 L648 621 L769 693 L880 608 L979 672 V866 H101Z" fill="#243845" />
      <path d="M312 312 V866 M531 312 V866 M751 312 V866 M101 590 H979" stroke="#9AA9AC" strokeWidth="12" opacity=".82" />
      <path d="M0 234 H1080 M0 1018 H1080" stroke="#D2C7AE" strokeWidth="8" opacity=".34" />
      <path d="M85 148 H333 M405 148 H676 M746 148 H995" stroke="#FFF0CF" strokeWidth="13" strokeLinecap="round" />
      <path d="M0 1078 Q540 1134 1080 1078 V1920 H0Z" fill="url(#garage-floor)" />
      <path d="M0 1260 Q540 1314 1080 1260 M0 1495 Q540 1542 1080 1495 M0 1744 Q540 1781 1080 1744" fill="none" stroke="#AAB0AE" strokeWidth="5" opacity=".27" />
      <path d="M116 1920 L430 1104 M394 1920 L498 1110 M690 1920 L583 1110 M1006 1920 L650 1104" fill="none" stroke="#B1B8B8" strokeWidth="5" opacity=".2" />
      <ellipse cx="450" cy="1405" rx="325" ry="167" fill="#F0D8A0" opacity={.08 + awe * .08} />
      <ellipse cx="850" cy="1405" rx="325" ry="167" fill="#E5B778" opacity={.07 + awe * .07} />
      <g transform={`translate(0 ${cameraLift})`}>
        <FrontSupercar x={218} y={1170} scale={0.82} paint="#171B21" accent="#CF4639" />
        <FrontSupercar x={638} y={1170} scale={0.82} paint="#AEB8BB" accent="#315D70" />
        {character}
      </g>
      <path d="M0 0 H1080 V1920 H0Z" fill="#E8C991" opacity=".025" />
    </svg>
  );
};

const CarFinal: React.FC<{ frame: number }> = ({ frame }) => {
  const reveal = progress(frame, 0, 24);
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
      <MansionBackground frame={0} />
      <path d="M0 1320 Q280 1265 545 1325 Q796 1264 1080 1308 V1920 H0Z" fill="#C5B58F" />
      <path d="M0 1502 L1080 1434 M0 1713 L1080 1641" stroke="#91856C" strokeWidth="8" opacity=".46" />
      <path d="M151 1920 L505 1318 M374 1920 L552 1315 M0 1912 L507 1317 M1080 1892 L552 1315" stroke="#E2D6B9" strokeWidth="7" opacity=".45" />
      <MansionFountain x={817} y={1088} scale={0.55} />
      <g transform={`translate(${interpolate(reveal, [0, 1], [70, 0])} 0)`}>
        <FrontSupercar x={430} y={1115} scale={1.1} paint="#171B21" accent="#CF4639" />
        <Alex x={32} y={1192} scale={1.38} face="excited" look={0.7} turn={0.8} frame={frame} />
      </g>
      <path d="M0 0 H1080 V1920 H0Z" fill="#E7AD52" opacity=".04" />
    </svg>
  );
};

const Clip1: React.FC = () => {
  const frame = useCurrentFrame();
  const overheadExit = interpolate(frame, [64, 76], [1, 0], { easing: t.ease.inOut, ...clamp });
  const walkIn = progress(frame, 68, 79);
  const walkExit = interpolate(frame, [149, 159], [1, 0], { easing: t.ease.inOut, ...clamp });
  const dashboardIn = progress(frame, 152, 163);
  const dashboardExit = interpolate(frame, [210, 220], [1, 0], { easing: t.ease.inOut, ...clamp });
  const heroIn = progress(frame, 214, 227);
  return (
    <AbsoluteFill style={{ backgroundColor: "#2A211D" }}>
      <AbsoluteFill style={{ opacity: overheadExit }}>
        <BirdsEyeBedroom frame={frame} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: walkIn * walkExit }}>
        <WalkToComputer frame={Math.max(0, frame - 68)} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: dashboardIn * dashboardExit }}>
        <DashboardCloseup frame={frame - 152} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: heroIn }}>
        <ComputerHero frame={frame} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Clip2: React.FC = () => {
  const frame = useCurrentFrame();
  const startImageOpacity = interpolate(frame, [0, 5], [1, 0], { easing: t.ease.inOut, ...clamp });
  const roomExit = interpolate(frame, [83, 90], [1, 0], { easing: t.ease.inOut, ...clamp });
  const revealIn = progress(frame, 88, 99);
  const revealOut = interpolate(frame, [180, 194], [1, 0], { easing: t.ease.inOut, ...clamp });
  const carIn = progress(frame, 180, 197);
  return (
    <AbsoluteFill style={{ backgroundColor: "#E8BD75" }}>
      <AbsoluteFill style={{ opacity: roomExit }}>
        <RoomToMansion frame={frame} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: revealIn * revealOut }}>
        <MansionReveal frame={frame} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: carIn }}>
        <CarFinal frame={frame - 180} />
      </AbsoluteFill>
      {frame < 13 ? (
        <AbsoluteFill style={{ opacity: startImageOpacity }}>
          <Img src={staticFile("birthday/clip1-final.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const BirthdayMillionaireClip1: React.FC = () => <Clip1 />;
export const BirthdayMillionaireClip2: React.FC = () => <Clip2 />;
export const BIRTHDAY_VIDEO_FRAMES = FRAMES;
