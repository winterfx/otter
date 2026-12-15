/**
 * 手绘绘本风 SVG 插画集
 * 统一采用温暖可可棕描边 (#593f32)、蓬松丰盈发量、糯米团子萌脸、圣诞暖冬绘本配色
 */
window.STORY_ART = (function () {
  const INK = '#593f32';
  const HAIR = '#5c3f31';
  const HAIR_LIGHT = '#87604b';
  const SKIN = '#ffe6d4';
  const BLUSH = '#f49d94';

  const pineGarlandSVG = `
    <svg viewBox="0 0 420 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.72" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-6 8 C 28 16, 62 18, 102 10" stroke="#4f725c" stroke-width="1.8" />
        <path d="M12 12 L 22 24 M 24 14 L 30 4 M 36 16 L 45 27 M 48 16 L 56 6 M 62 15 L 70 25 M 76 14 L 84 5" stroke="#62896f" stroke-width="1.35" />
        <circle cx="34" cy="18" r="3" fill="#c75245" />
        <circle cx="40" cy="21" r="2.4" fill="#d96b5e" />
        <circle cx="72" cy="15" r="2.2" fill="#e4be76" />
      </g>
      <g opacity="0.72" stroke-linecap="round" stroke-linejoin="round">
        <path d="M426 8 C 392 16, 358 18, 318 10" stroke="#4f725c" stroke-width="1.8" />
        <path d="M408 12 L 398 24 M 396 14 L 390 4 M 384 16 L 375 27 M 372 16 L 364 6 M 358 15 L 350 25 M 344 14 L 336 5" stroke="#62896f" stroke-width="1.35" />
        <circle cx="386" cy="18" r="3" fill="#c75245" />
        <circle cx="380" cy="21" r="2.4" fill="#d96b5e" />
        <circle cx="348" cy="15" r="2.2" fill="#e4be76" />
      </g>
      <path class="twinkle-star" d="M210 10 L212 16 L218 18 L212 20 L210 26 L208 20 L202 18 L208 16 Z" fill="#e6c37d" opacity="0.82" />
    </svg>
  `;

  const letterWreathSVG = `
    <svg viewBox="0 0 140 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M62 28 C 46 28, 32 23, 18 16" stroke="#62846c" stroke-width="1.6" />
        <path d="M48 26 C 42 18, 34 18, 32 23 C 38 27, 43 27, 48 26 Z" fill="#7fa287" stroke="#53705c" stroke-width="1.2" />
        <path d="M35 22 C 29 14, 21 15, 20 20 C 26 23, 31 23, 35 22 Z" fill="#92b298" stroke="#53705c" stroke-width="1.1" />
        <path d="M52 27 C 49 34, 41 36, 36 32 C 41 28, 47 26, 52 27 Z" fill="#89aa90" stroke="#53705c" stroke-width="1.1" />
      </g>
      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M78 28 C 94 28, 108 23, 122 16" stroke="#62846c" stroke-width="1.6" />
        <path d="M92 26 C 98 18, 106 18, 108 23 C 102 27, 97 27, 92 26 Z" fill="#7fa287" stroke="#53705c" stroke-width="1.2" />
        <path d="M105 22 C 111 14, 119 15, 120 20 C 114 23, 109 23, 105 22 Z" fill="#92b298" stroke="#53705c" stroke-width="1.1" />
        <path d="M88 27 C 91 34, 99 36, 104 32 C 99 28, 93 26, 88 27 Z" fill="#89aa90" stroke="#53705c" stroke-width="1.1" />
      </g>
      <circle cx="70" cy="27" r="4" fill="#c45144" stroke="#8f362c" stroke-width="1" />
      <circle cx="64.5" cy="30.5" r="3" fill="#d46658" stroke="#8f362c" stroke-width="0.9" />
      <circle cx="75.5" cy="30.5" r="3" fill="#d46658" stroke="#8f362c" stroke-width="0.9" />
      <circle cx="68.8" cy="25.6" r="1" fill="#fbe4dc" />
      <path class="twinkle-star" d="M70 5 L71.8 11.2 L78 13 L71.8 14.8 L70 21 L68.2 14.8 L62 13 L68.2 11.2 Z" fill="#e2b664" />
    </svg>
  `;

  /**
   * 圣诞草莓奶油小蛋糕 + 成套红金细蜡烛
   * 火焰中心锚点在 (110, 67)
   */
  const candleSVG = `
    <svg viewBox="0 0 220 255" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="flameAuraGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe8ac" stop-opacity="0.78" />
          <stop offset="46%" stop-color="#f2aa55" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#f2aa55" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="flameOuterGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#fff4c4" />
          <stop offset="52%" stop-color="#f8b253" />
          <stop offset="100%" stop-color="#da6843" />
        </linearGradient>
        <linearGradient id="flameInnerGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="70%" stop-color="#fff5cc" />
          <stop offset="100%" stop-color="#ffd27d" />
        </linearGradient>
        <linearGradient id="slenderCandleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fff9ee" />
          <stop offset="65%" stop-color="#f7ebd6" />
          <stop offset="100%" stop-color="#e8d4b7" />
        </linearGradient>
        <linearGradient id="spongeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#f8e3be" />
          <stop offset="55%" stop-color="#f2d29e" />
          <stop offset="100%" stop-color="#e4be84" />
        </linearGradient>
        <linearGradient id="creamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fffdf8" />
          <stop offset="100%" stop-color="#f7ecda" />
        </linearGradient>
        <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fbf4e8" />
          <stop offset="100%" stop-color="#e0d0b8" />
        </linearGradient>
        <clipPath id="slenderCandleClip">
          <rect x="102" y="80" width="16" height="58" rx="6" />
        </clipPath>
      </defs>

      <circle id="candleFlameHalo" cx="110" cy="52" r="62" fill="url(#flameAuraGrad)" />

      <g stroke="#ece4d7" stroke-linecap="round" fill="none">
        <path class="smoke-wisp smoke-wisp-1" d="M110 68 C 105 56, 118 48, 112 34 C 107 24, 116 14, 110 4" stroke-width="2.4" />
        <path class="smoke-wisp smoke-wisp-2" d="M111 67 C 119 57, 102 44, 113 29 C 120 19, 107 11, 116 2" stroke-width="1.7" />
        <path class="smoke-wisp smoke-wisp-3" d="M109 67 C 101 59, 107 46, 101 34" stroke-width="1.3" />
      </g>

      <g id="candleFlameGroup">
        <path d="M110 24 C 118 36, 124 47, 122 57 C 120.5 64, 115.5 67.5, 110 67.5 C 104.5 67.5, 99.5 64, 98 57 C 96 47, 102 36, 110 24 Z" fill="url(#flameOuterGrad)" />
        <path d="M110 38 C 114.5 45, 117 51.5, 116 57.5 C 115 62, 112.5 64, 110 64 C 107.5 64, 105 62, 104 57.5 C 103 51.5, 105.5 45, 110 38 Z" fill="url(#flameInnerGrad)" />
        <ellipse cx="110" cy="63" rx="4" ry="2" fill="#9bc2d9" opacity="0.45" />
      </g>

      <path d="M110 81 Q 110.8 73, 110 67" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" />
      <circle id="wickEmber" cx="110" cy="67" r="3" fill="#ff7b47" />

      <ellipse cx="110" cy="229" rx="76" ry="13" fill="#081012" opacity="0.42" />

      <g stroke-linecap="round" stroke-linejoin="round">
        <path d="M40 214 C 28 208, 22 200, 19 193" stroke="#53755e" stroke-width="2" />
        <path d="M33 210 L 27 216 M 29 205 L 34 198 M 24 201 L 17 203 M 22 197 L 25 191" stroke="#6d9279" stroke-width="1.5" />
        <path d="M174 210 C 186 203, 194 205, 198 211 C 191 217, 182 217, 174 210 Z" fill="#70947b" stroke="#486351" stroke-width="1.3" />
        <path d="M171 213 C 180 219, 188 220, 194 217 C 188 211, 180 210, 171 213 Z" fill="#84a88f" stroke="#486351" stroke-width="1.2" />
      </g>

      <path d="M34 206 C 34 198, 186 198, 186 206 C 188 220, 160 229, 110 229 C 60 229, 32 220, 34 206 Z" fill="url(#plateGrad)" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
      <ellipse cx="110" cy="206" rx="73" ry="12" fill="#fffaf2" stroke="${INK}" stroke-width="1.7" />
      <path d="M48 213 C 76 222, 144 222, 172 213" stroke="#d8ae65" stroke-width="1.4" stroke-linecap="round" opacity="0.82" />

      <path d="M56 146 L 164 146 L 166 200 C 166 211, 54 211, 54 200 Z" fill="url(#spongeGrad)" stroke="${INK}" stroke-width="2" stroke-linejoin="round" />
      <path d="M55 184 Q 82 189, 110 185 T 165 184 L 165 190 Q 138 194, 110 190 T 55 190 Z" fill="#e5867d" opacity="0.72" />

      <path d="M54 146 C 54 132, 166 132, 166 146 L 166 164 C 166 172, 157 173, 154 166 C 151 159, 145 159, 142 170 C 139 180, 130 180, 127 169 C 124 159, 117 160, 114 173 C 111 182, 102 182, 99 171 C 96 160, 89 160, 86 170 C 83 179, 74 179, 71 168 C 68 158, 62 159, 59 166 C 56 172, 54 168, 54 162 Z" fill="url(#creamGrad)" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
      <ellipse cx="110" cy="142" rx="55" ry="13.5" fill="#fffdf8" stroke="${INK}" stroke-width="1.8" />

      <g>
        <path d="M72 139 C 68 129, 75 120, 82 121 C 89 122, 94 131, 88 140 C 84 145, 75 144, 72 139 Z" fill="#d85449" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" />
        <path d="M77 121 C 79 116, 84 116, 85 121 C 82 123, 79 123, 77 121 Z" fill="#6f9479" stroke="${INK}" stroke-width="1.1" />
        <circle cx="77" cy="130" r="0.9" fill="#ffe7b5" />
        <circle cx="83" cy="128" r="0.9" fill="#ffe7b5" />
        <circle cx="80" cy="135" r="0.9" fill="#ffe7b5" />
        <circle cx="85" cy="134" r="0.9" fill="#ffe7b5" />
      </g>
      <g>
        <path d="M132 140 C 127 131, 132 122, 139 121 C 146 120, 152 129, 148 139 C 145 144, 136 145, 132 140 Z" fill="#d85449" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" />
        <path d="M135 121 C 136 116, 141 116, 143 121 C 140 123, 137 123, 135 121 Z" fill="#6f9479" stroke="${INK}" stroke-width="1.1" />
        <circle cx="137" cy="128" r="0.9" fill="#ffe7b5" />
        <circle cx="143" cy="130" r="0.9" fill="#ffe7b5" />
        <circle cx="136" cy="135" r="0.9" fill="#ffe7b5" />
        <circle cx="142" cy="136" r="0.9" fill="#ffe7b5" />
      </g>
      <path d="M60 142 C 58 136, 66 132, 68 138 C 70 142, 63 145, 60 142 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.3" />
      <path d="M152 138 C 154 132, 162 136, 160 142 C 157 145, 150 142, 152 138 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.3" />
      <circle cx="95" cy="145" r="1.8" fill="#e6bd6b" />
      <circle cx="126" cy="145" r="1.8" fill="#e6bd6b" />

      <path d="M97 140 C 97 131, 105 129, 110 132 C 115 129, 123 131, 123 140 C 123 145, 97 145, 97 140 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.5" />

      <rect x="102" y="80" width="16" height="58" rx="6" fill="url(#slenderCandleGrad)" />
      <g clip-path="url(#slenderCandleClip)" opacity="0.72">
        <path d="M96 96 L 124 86 L 124 92 L 96 102 Z" fill="#d45c4f" />
        <path d="M96 112 L 124 102 L 124 106 L 96 116 Z" fill="#e2b969" />
        <path d="M96 126 L 124 116 L 124 122 L 96 132 Z" fill="#d45c4f" />
      </g>
      <rect x="102" y="80" width="16" height="58" rx="6" stroke="${INK}" stroke-width="1.8" />
      <ellipse cx="110" cy="81.5" rx="7.5" ry="2.6" fill="#fffcf5" stroke="${INK}" stroke-width="1.4" />
      <path d="M104 83 C 104 89, 106 94, 108 94 C 110 94, 110.5 87, 112 85" fill="#fffcf5" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" />

      <ellipse cx="89" cy="197" rx="5.2" ry="2.8" fill="${BLUSH}" opacity="0.58" />
      <ellipse cx="131" cy="197" rx="5.2" ry="2.8" fill="${BLUSH}" opacity="0.58" />

      <g class="face-expr face-sleep" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" fill="none">
        <path d="M93 192 C 95 195, 98.5 195, 100.5 192" />
        <path d="M119.5 192 C 121.5 195, 125 195, 127 192" />
        <path d="M107.5 197.5 Q 110 199.5, 112.5 197.5" stroke-width="1.5" />
      </g>
      <g class="face-expr face-happy" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" fill="none">
        <path d="M93 194 C 95 190.5, 98.5 190.5, 100.5 194" />
        <path d="M119.5 194 C 121.5 190.5, 125 190.5, 127 194" />
        <path d="M106.5 196.5 Q 110 200.5, 113.5 196.5" stroke-width="1.7" />
      </g>
      <g class="face-expr face-blow" stroke="${INK}" stroke-width="1.7" stroke-linecap="round">
        <circle cx="96.5" cy="192.5" r="2.1" fill="${INK}" />
        <circle cx="123.5" cy="192.5" r="2.1" fill="${INK}" />
        <circle cx="95.7" cy="191.7" r="0.7" fill="#ffffff" stroke="none" />
        <circle cx="122.7" cy="191.7" r="0.7" fill="#ffffff" stroke="none" />
        <ellipse cx="110" cy="198" rx="2.8" ry="3.4" fill="#df7b70" stroke="${INK}" stroke-width="1.4" />
      </g>
      <g class="face-expr face-cozy" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" fill="none">
        <path d="M93 193 C 95 190.5, 98.5 190.5, 100.5 193" />
        <path d="M119.5 193 C 121.5 190.5, 125 190.5, 127 193" />
        <path d="M107 197 Q 110 200, 113 197" stroke-width="1.7" />
      </g>

      <circle cx="48" cy="212" r="3.8" fill="#c94f43" stroke="#7d2f27" stroke-width="1.1" />
      <circle cx="55" cy="216" r="3.1" fill="#db6659" stroke="#7d2f27" stroke-width="1" />
      <circle cx="46.8" cy="210.8" r="1" fill="#fde3dc" />
      <circle cx="170" cy="214" r="3.3" fill="#c94f43" stroke="#7d2f27" stroke-width="1" />
      <circle cx="168.8" cy="212.8" r="0.9" fill="#fde3dc" />
    </svg>
  `;

  /**
   * 6幅发量蓬松、超软萌绘本小女孩成长插画（1995 → 2026）
   * 关键比例：高蓬松头顶发冠 + 遮住额头的柔软厚刘海 + 贴脸两鬓碎发 + 亮晶晶大眼
   */
  const milestones = {
    // 1995：戴着毛绒小熊帽、露出软软栗色卷刘海的小宝宝
    baby: `
      <svg viewBox="0 0 280 205" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g class="float-slower">
          <path d="M62 42 C 48 45, 42 58, 48 71 C 54 83, 68 87, 79 79 C 68 80, 58 73, 57 62 C 56 54, 58 47, 62 42 Z" fill="#f1cf82" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
        </g>
        <path class="twinkle-star" d="M214 40 L216.2 46.8 L223 49 L216.2 51.2 L214 58 L211.8 51.2 L205 49 L211.8 46.8 Z" fill="#e6b85e" />
        <path class="twinkle-star" d="M188 32 L189.4 36.2 L193.5 37.5 L189.4 38.8 L188 43 L186.6 38.8 L182.5 37.5 L186.6 36.2 Z" fill="#df7a6d" style="animation-delay:0.8s" />
        <circle cx="90" cy="36" r="2.4" fill="#e6b85e" opacity="0.78" />
        <circle cx="228" cy="74" r="2.2" fill="#82a58c" opacity="0.72" />

        <g class="float-slow">
          <!-- 软绵绵云朵摇篮 -->
          <path d="M72 150 C 58 150, 54 136, 65 128 C 67 115, 84 111, 95 119 C 106 110, 126 110, 136 118 C 149 110, 169 112, 178 122 C 191 116, 207 123, 205 136 C 216 141, 211 154, 196 154 L 80 154 C 75 154, 72 152, 72 150 Z" fill="#fffdf9" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />

          <!-- 草莓奶油小襁褓 -->
          <path d="M101 124 C 101 102, 179 102, 179 126 C 179 147, 160 157, 140 157 C 118 157, 101 146, 101 124 Z" fill="#f3cdc4" stroke="${INK}" stroke-width="1.8" />
          <path d="M108 134 Q 140 146, 172 132" stroke="#d25d50" stroke-width="2.2" stroke-linecap="round" opacity="0.78" />
          <path d="M140 140 C 134 134, 129 138, 135 142 M 140 140 C 146 134, 151 138, 145 142" fill="#d25d50" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round" />
          <circle cx="122" cy="145" r="2" fill="#fffaf0" />
          <circle cx="158" cy="144" r="2" fill="#fffaf0" />

          <!-- 毛绒小熊耳朵头套 -->
          <circle cx="114" cy="66" r="11" fill="#fff5e4" stroke="${INK}" stroke-width="1.8" />
          <circle cx="114" cy="66" r="5.5" fill="#f2c4ba" />
          <circle cx="166" cy="66" r="11" fill="#fff5e4" stroke="${INK}" stroke-width="1.8" />
          <circle cx="166" cy="66" r="5.5" fill="#f2c4ba" />
          <path d="M106 96 C 105 68, 122 57, 140 57 C 158 57, 175 68, 174 96 C 173 116, 157 125, 140 125 C 123 125, 107 116, 106 96 Z" fill="#fff5e4" stroke="${INK}" stroke-width="1.9" />

          <!-- 糯米小圆脸 -->
          <path d="M115 96 C 115 76, 126 69, 140 69 C 154 69, 165 76, 165 96 C 165 112, 154 119, 140 119 C 126 119, 115 112, 115 96 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.7" />
          <!-- 丰盈软萌的栗色宝宝刘海（柔柔盖住额头！） -->
          <path d="M115 92 C 114 73, 125 66, 140 66 C 155 66, 166 73, 165 92 C 160 85, 155 83, 150 88 C 146 82, 134 82, 130 88 C 125 83, 120 85, 115 92 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />

          <!-- 甜睡的弯弯睫毛与肉肉腮红 -->
          <path d="M126 99 Q 130 103, 134 99" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
          <path d="M146 99 Q 150 103, 154 99" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
          <ellipse cx="123" cy="105" rx="5.2" ry="3" fill="${BLUSH}" opacity="0.65" />
          <ellipse cx="157" cy="105" rx="5.2" ry="3" fill="${BLUSH}" opacity="0.65" />
          <path d="M137 107 Q 140 110.5, 143 107" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />

          <circle cx="115" cy="123" r="6.5" fill="${SKIN}" stroke="${INK}" stroke-width="1.6" />
          <circle cx="165" cy="123" r="6.5" fill="${SKIN}" stroke="${INK}" stroke-width="1.6" />
        </g>

        <path d="M46 178 Q 140 168, 234 178" stroke="#c9b89f" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="4 6" />
      </svg>
    `,

    // 2001：蓬松满头栗发 + 双马尾蝴蝶结 + 厚齐刘海大眼睛萌娃
    child: `
      <svg viewBox="0 0 280 205" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g class="sway-gentle" opacity="0.92">
          <path d="M46 164 L 62 124 L 78 164 Z" fill="#7fa287" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M51 141 L 62 111 L 73 141 Z" fill="#95b79c" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
          <line x1="62" y1="164" x2="62" y2="174" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" />
          <path class="twinkle-star" d="M62 102 L63.5 106.5 L68 108 L63.5 109.5 L62 114 L60.5 109.5 L56 108 L60.5 106.5 Z" fill="#e8ba5f" />
          <circle cx="58" cy="148" r="2.4" fill="#d96254" />
          <circle cx="67" cy="136" r="2.2" fill="#f5cf7d" />
        </g>

        <g class="twinkle-star" stroke="#fffbf0" stroke-width="1.6" stroke-linecap="round">
          <path d="M208 54 L208 66 M202 60 L214 60 M204 56 L212 64 M212 56 L204 64" />
        </g>
        <circle cx="224" cy="86" r="2.4" fill="#e6b85e" opacity="0.82" />
        <circle cx="94" cy="40" r="2.4" fill="#df7a6d" opacity="0.72" />

        <g class="float-slow">
          <!-- 鹅黄色小圆书包 -->
          <rect x="160" y="116" width="21" height="25" rx="8" fill="#eec26b" stroke="${INK}" stroke-width="1.7" />
          <path d="M160 125 Q 170 129, 181 125" stroke="${INK}" stroke-width="1.4" />

          <!-- 蹦跳小短腿与红皮鞋 -->
          <path d="M132 154 L 125 168" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
          <path d="M150 154 L 159 167" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
          <ellipse cx="122" cy="170" rx="6.5" ry="4" fill="#cc574a" stroke="${INK}" stroke-width="1.5" />
          <ellipse cx="162" cy="169" rx="6.5" ry="4" fill="#cc574a" stroke="${INK}" stroke-width="1.5" />

          <!-- 松绿白绒边冬装小裙 -->
          <path d="M123 116 L 159 116 L 169 155 C 152 160, 130 160, 113 155 Z" fill="#779a81" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M114 151 Q 141 158, 168 151" stroke="#fffaf0" stroke-width="4" stroke-linecap="round" />
          <circle cx="141" cy="130" r="2.1" fill="#f7e1a8" />
          <circle cx="141" cy="140" r="2.1" fill="#f7e1a8" />

          <!-- 小手臂与红手套 -->
          <path d="M123 123 L 103 115" stroke="#779a81" stroke-width="7" stroke-linecap="round" />
          <path d="M123 123 L 103 115" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
          <path d="M159 123 L 179 111" stroke="#779a81" stroke-width="7" stroke-linecap="round" />
          <path d="M159 123 L 179 111" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
          <circle cx="101" cy="114" r="5.5" fill="#d4594c" stroke="${INK}" stroke-width="1.5" />
          <circle cx="181" cy="110" r="5.5" fill="#d4594c" stroke="${INK}" stroke-width="1.5" />

          <!-- 蓬松草莓红围巾 -->
          <path d="M122 115 Q 141 124, 160 115" stroke="#d4594c" stroke-width="10" stroke-linecap="round" />
          <path d="M122 115 Q 141 124, 160 115" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" fill="none" />
          <path d="M128 120 C 120 131, 113 137, 107 139" stroke="#d4594c" stroke-width="7.5" stroke-linecap="round" />

          <!-- 丰盈大双马尾（毛茸茸蓬起来） -->
          <path d="M107 74 C 86 68, 82 98, 99 106 C 107 109, 115 98, 114 86 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M175 74 C 196 68, 200 98, 183 106 C 175 109, 167 98, 168 86 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <!-- 完整饱满的后脑勺圆发包 -->
          <path d="M105 86 C 103 52, 120 44, 141 44 C 162 44, 179 52, 177 86 C 176 106, 162 115, 141 115 C 120 115, 106 106, 105 86 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.9" />

          <!-- 两个大红蝴蝶结发绳 -->
          <path d="M108 75 C 100 68, 97 77, 105 79 M 108 75 C 113 67, 118 74, 110 79" fill="#dc5e50" stroke="${INK}" stroke-width="1.3" />
          <path d="M174 75 C 182 68, 185 77, 177 79 M 174 75 C 169 67, 164 74, 172 79" fill="#dc5e50" stroke="${INK}" stroke-width="1.3" />

          <!-- 糯米团子圆脸 -->
          <path d="M115 88 C 115 68, 126 62, 141 62 C 156 62, 167 68, 167 88 C 167 106, 156 114, 141 114 C 126 114, 115 106, 115 88 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" />

          <!-- 蓬松厚实的齐刘海 + 贴脸两鬓（饱满覆盖额头至眉眼上方！） -->
          <path d="M108 82 C 108 50, 124 44, 141 44 C 158 44, 174 50, 174 82 C 174 96, 171 106, 165 108 C 166 98, 165 89, 162 84 C 157 86, 153 84, 151 78 C 148 85, 143 87, 139 80 C 136 87, 130 86, 127 79 C 124 85, 121 86, 119 84 C 117 89, 116 98, 117 108 C 111 106, 108 96, 108 82 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <!-- 头顶高光与呆毛 -->
          <path d="M126 57 Q 134 53, 141 56 M 149 56 Q 155 55, 158 59" stroke="${HAIR_LIGHT}" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <path d="M140 44 C 138 36, 146 34, 147 40" stroke="${HAIR}" stroke-width="2" stroke-linecap="round" />

          <!-- 亮晶晶大眼睛（带双高光） -->
          <ellipse cx="130" cy="92" rx="3.4" ry="4.1" fill="#3f2a21" />
          <ellipse cx="152" cy="92" rx="3.4" ry="4.1" fill="#3f2a21" />
          <circle cx="128.8" cy="90.3" r="1.4" fill="#ffffff" />
          <circle cx="131.1" cy="93.7" r="0.65" fill="#ffffff" />
          <circle cx="150.8" cy="90.3" r="1.4" fill="#ffffff" />
          <circle cx="153.1" cy="93.7" r="0.65" fill="#ffffff" />

          <ellipse cx="123" cy="98.5" rx="5" ry="2.8" fill="${BLUSH}" opacity="0.68" />
          <ellipse cx="159" cy="98.5" rx="5" ry="2.8" fill="${BLUSH}" opacity="0.68" />
          <path d="M136 99.5 Q 141 105, 146 99.5" stroke="${INK}" stroke-width="1.7" stroke-linecap="round" />
        </g>

        <path d="M38 174 Q 140 165, 242 175" stroke="#c5b49b" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    `,

    // 2008：蓬松内扣梨花头 + 齐刘海 + 歪戴红贝雷帽的阅读少女
    teen: `
      <svg viewBox="0 0 280 205" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M104 106 C 124 72, 158 58, 200 50" stroke="#d4a664" stroke-width="1.5" stroke-dasharray="4 5" stroke-linecap="round" />
        <g class="float-slower">
          <path d="M198 50 L 228 38 L 212 60 L 206 52 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M198 50 L 228 38 L 206 52" stroke="${INK}" stroke-width="1.2" />
        </g>

        <path class="twinkle-star" d="M66 50 L67.8 55.2 L73 57 L67.8 58.8 L66 64 L64.2 58.8 L59 57 L64.2 55.2 Z" fill="#e6b75d" />
        <g class="float-slow" stroke="#ca5c4e" stroke-width="1.6" stroke-linecap="round">
          <path d="M218 98 L 218 83 L 229 80 L 229 94" />
          <circle cx="215.5" cy="98" r="2.6" fill="#ca5c4e" />
          <circle cx="226.5" cy="94" r="2.6" fill="#ca5c4e" />
        </g>

        <g>
          <path d="M50 174 C 90 160, 190 160, 230 174" stroke="#bfa98c" stroke-width="1.7" stroke-linecap="round" />

          <!-- 丰盈内扣中短发后层 -->
          <path d="M94 74 C 86 96, 86 126, 102 132 L 162 132 C 178 126, 178 96, 170 74 C 166 50, 148 44, 132 44 C 116 44, 98 50, 94 74 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />

          <!-- 焦糖毛衣 + 白蕾丝娃娃领 -->
          <path d="M104 120 C 106 112, 158 112, 160 120 L 169 166 L 95 166 Z" fill="#e0a26c" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M117 114 C 120 125, 130 125, 132 120 C 134 125, 144 125, 147 114 Z" fill="#fffaf0" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" />

          <!-- 圆润甜美脸庞 -->
          <path d="M107 88 C 107 69, 118 63, 132 63 C 146 63, 157 69, 157 88 C 157 106, 146 114, 132 114 C 118 114, 107 106, 107 88 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" />

          <!-- 蓬松柔软空气刘海 + 两鬓碎发（严密盖住额头！） -->
          <path d="M98 84 C 98 56, 114 48, 132 48 C 150 48, 166 56, 166 84 C 166 100, 162 112, 155 116 C 157 104, 156 92, 153 84 C 148 86, 143 85, 140 79 C 137 86, 131 87, 127 80 C 123 86, 117 86, 112 84 C 109 92, 108 104, 110 116 C 103 112, 98 100, 98 84 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />

          <!-- 莓果红小贝雷帽（稳稳戴在蓬松头顶上） -->
          <path d="M96 63 C 101 41, 138 37, 162 52 C 169 57, 167 67, 157 66 C 139 60, 113 60, 96 63 Z" fill="#cb574a" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M131 42 L 134 36" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" />

          <!-- 亮晶晶大眼睛 -->
          <ellipse cx="121" cy="92" rx="3.2" ry="3.9" fill="#3f2a21" />
          <ellipse cx="143" cy="92" rx="3.2" ry="3.9" fill="#3f2a21" />
          <circle cx="120" cy="90.5" r="1.3" fill="#ffffff" />
          <circle cx="142" cy="90.5" r="1.3" fill="#ffffff" />
          <ellipse cx="114.5" cy="98" rx="4.8" ry="2.6" fill="${BLUSH}" opacity="0.65" />
          <ellipse cx="149.5" cy="98" rx="4.8" ry="2.6" fill="${BLUSH}" opacity="0.65" />
          <path d="M128 99.5 Q 132 103.5, 136 99.5" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />

          <!-- 捧着故事绘本 -->
          <path d="M102 137 Q 117 130, 132 138 Q 147 130, 162 137 L 157 161 Q 144 155, 132 162 Q 120 155, 107 161 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" />
          <line x1="132" y1="138" x2="132" y2="162" stroke="${INK}" stroke-width="1.4" />
          <path d="M111 144 L 124 143 M 111 149 L 123 148 M 140 143 L 153 144 M 140 148 L 152 149" stroke="#c4b29a" stroke-width="1.2" stroke-linecap="round" />
          <circle cx="105" cy="148" r="4.8" fill="${SKIN}" stroke="${INK}" stroke-width="1.4" />
          <circle cx="159" cy="148" r="4.8" fill="${SKIN}" stroke="${INK}" stroke-width="1.4" />
        </g>
      </svg>
    `,

    // 2014：蓬松微卷长发 + 毛绒白耳罩 + 牛角扣大衣与复古行李箱
    youth: `
      <svg viewBox="0 0 280 205" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 170 Q 92 138, 152 160 T 246 156" fill="#d7e2da" opacity="0.72" />
        <path d="M206 150 L 214 126 L 222 150 Z" fill="#7d9d86" opacity="0.88" />
        <path d="M222 152 L 228 134 L 234 152 Z" fill="#6f9079" opacity="0.88" />

        <path class="twinkle-star" d="M204 46 L206.5 53.5 L214 56 L206.5 58.5 L204 66 L201.5 58.5 L194 56 L201.5 53.5 Z" fill="#e6b65c" />
        <circle cx="178" cy="42" r="2.2" fill="#e6b65c" opacity="0.82" />
        <circle cx="228" cy="68" r="2.2" fill="#d8695a" opacity="0.72" />

        <g class="float-slow">
          <!-- 丰盈飘逸的长发后层 -->
          <path d="M84 74 C 72 98, 68 122, 82 138 C 96 136, 114 128, 134 124 C 144 106, 146 82, 136 62 C 130 46, 98 46, 84 74 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />

          <line x1="106" y1="148" x2="103" y2="171" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
          <line x1="122" y1="148" x2="128" y2="170" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
          <ellipse cx="102" cy="173" rx="6.2" ry="3.5" fill="#785440" stroke="${INK}" stroke-width="1.4" />
          <ellipse cx="129" cy="172" rx="6.2" ry="3.5" fill="#785440" stroke="${INK}" stroke-width="1.4" />

          <!-- 燕麦色牛角扣大衣 -->
          <path d="M94 106 L 132 106 L 142 152 C 124 157, 102 157, 86 151 Z" fill="#e6d6bc" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <line x1="112" y1="122" x2="120" y2="122" stroke="#8c6248" stroke-width="2.6" stroke-linecap="round" />
          <line x1="112" y1="134" x2="120" y2="134" stroke="#8c6248" stroke-width="2.6" stroke-linecap="round" />

          <!-- 飘动圣诞红围巾 -->
          <path d="M96 104 Q 114 113, 132 104" stroke="#cc5447" stroke-width="9" stroke-linecap="round" />
          <path d="M98 108 C 84 116, 72 117, 65 113" stroke="#cc5447" stroke-width="7" stroke-linecap="round" />

          <!-- 圆润脸庞 -->
          <path d="M93 83 C 93 65, 102 59, 114 59 C 126 59, 136 65, 136 83 C 136 99, 126 105, 114 105 C 102 105, 93 99, 93 83 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" />

          <!-- 丰盈高颅顶刘海 + 垂落侧发 -->
          <path d="M87 80 C 86 52, 100 46, 114 46 C 129 46, 142 53, 141 80 C 141 94, 138 103, 132 106 C 134 95, 134 86, 132 79 C 127 82, 121 81, 118 75 C 114 82, 107 83, 102 77 C 98 82, 95 83, 93 81 C 92 89, 92 98, 95 106 C 89 102, 87 92, 87 80 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M103 57 Q 112 53, 122 57" stroke="${HAIR_LIGHT}" stroke-width="1.9" stroke-linecap="round" opacity="0.65" />

          <!-- 毛绒耳罩（温柔戴在丰盈头发上） -->
          <path d="M86 80 C 86 43, 142 43, 142 80" stroke="#c95649" stroke-width="2.8" stroke-linecap="round" />
          <circle cx="87" cy="85" r="7.4" fill="#fffaf0" stroke="${INK}" stroke-width="1.6" />
          <circle cx="141" cy="85" r="7.4" fill="#fffaf0" stroke="${INK}" stroke-width="1.6" />

          <!-- 闪亮期待的大眼睛 -->
          <ellipse cx="107" cy="86" rx="3" ry="3.6" fill="#3f2a21" />
          <ellipse cx="124" cy="86" rx="3" ry="3.6" fill="#3f2a21" />
          <circle cx="106.1" cy="84.7" r="1.25" fill="#ffffff" />
          <circle cx="123.1" cy="84.7" r="1.25" fill="#ffffff" />
          <ellipse cx="101" cy="92" rx="4.4" ry="2.4" fill="${BLUSH}" opacity="0.65" />
          <ellipse cx="129" cy="92" rx="4.4" ry="2.4" fill="${BLUSH}" opacity="0.65" />
          <path d="M112 93 Q 116 96.5, 120 93" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />

          <!-- 复古行李箱 -->
          <path d="M130 120 L 150 136" stroke="${INK}" stroke-width="2" stroke-linecap="round" />
          <rect x="148" y="137" width="34" height="27" rx="6" fill="#c27258" stroke="${INK}" stroke-width="1.8" />
          <path d="M159 137 L 159 131 C 159 129, 171 129, 171 131 L 171 137" stroke="${INK}" stroke-width="1.7" />
          <line x1="156" y1="137" x2="156" y2="164" stroke="#eccb8c" stroke-width="2.2" />
          <line x1="174" y1="137" x2="174" y2="164" stroke="#eccb8c" stroke-width="2.2" />
          <path d="M165 146 L166.3 149.2 L169.5 150.5 L166.3 151.8 L165 155 L163.7 151.8 L160.5 150.5 L163.7 149.2 Z" fill="#fff7e2" />
        </g>

        <path d="M40 177 Q 140 169, 240 177" stroke="#c3b39b" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    `,

    // 2020：丰盈丸子头 + 柔软厚刘海碎发 + 暖窗热可可杯的治愈女孩
    bloom: `
      <svg viewBox="0 0 280 205" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M160 158 L 160 72 C 160 44, 226 44, 226 72 L 226 158 Z" fill="#273c3f" stroke="${INK}" stroke-width="1.8" />
        <line x1="193" y1="51" x2="193" y2="158" stroke="#f7eedd" stroke-width="2" />
        <line x1="160" y1="104" x2="226" y2="104" stroke="#f7eedd" stroke-width="2" />
        <circle cx="176" cy="78" r="2" fill="#fff7e6" opacity="0.88" />
        <circle cx="209" cy="86" r="1.8" fill="#fff7e6" opacity="0.78" />
        <circle cx="180" cy="128" r="1.6" fill="#fff7e6" opacity="0.7" />
        <path class="twinkle-star" d="M210 64 L211.5 68.5 L216 70 L211.5 71.5 L210 76 L208.5 71.5 L204 70 L208.5 68.5 Z" fill="#ffd98a" />

        <path d="M150 54 Q 193 73, 236 53" stroke="${INK}" stroke-width="1.2" opacity="0.7" />
        <circle class="twinkle-star" cx="166" cy="61" r="3.5" fill="#ffd782" />
        <circle class="twinkle-star" cx="193" cy="65" r="3.7" fill="#f5a87a" style="animation-delay:0.5s" />
        <circle class="twinkle-star" cx="220" cy="60" r="3.5" fill="#ffd782" style="animation-delay:1s" />

        <g>
          <!-- 大大蓬松小丸子头 + 蝴蝶结发圈 -->
          <circle cx="106" cy="48" r="15.5" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" />
          <path d="M98 44 Q 106 39, 114 44" stroke="${HAIR_LIGHT}" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
          <path d="M95 58 Q 106 63, 117 58" stroke="#d45e50" stroke-width="3.6" stroke-linecap="round" />

          <!-- 丰盈后发轮廓 -->
          <path d="M72 86 C 68 106, 74 128, 86 134 L 126 134 C 138 128, 144 106, 140 86 C 138 60, 124 54, 106 54 C 88 54, 74 60, 72 86 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" />

          <!-- 奶油针织开衫 -->
          <path d="M74 125 C 76 113, 136 113, 138 125 L 146 170 L 66 170 Z" fill="#f2d6b3" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M88 127 L 86 166 M 124 127 L 126 166" stroke="#d7b184" stroke-width="1.4" stroke-dasharray="3 4" />

          <!-- 圆润甜美脸庞 -->
          <path d="M81 92 C 81 73, 92 67, 106 67 C 120 67, 131 73, 131 92 C 131 109, 120 117, 106 117 C 92 117, 81 109, 81 92 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" />

          <!-- 丰盈软萌齐刘海 + 垂落两鬓微卷碎发 -->
          <path d="M75 88 C 75 60, 90 54, 106 54 C 122 54, 137 60, 137 88 C 137 104, 134 115, 126 119 C 129 107, 129 95, 127 87 C 122 89, 117 88, 114 82 C 110 89, 104 90, 100 83 C 96 89, 90 89, 86 87 C 83 95, 83 107, 86 119 C 78 115, 75 104, 75 88 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M93 65 Q 106 61, 119 65" stroke="${HAIR_LIGHT}" stroke-width="1.9" stroke-linecap="round" opacity="0.65" />

          <!-- 温暖弯眼笑 -->
          <path d="M93 96 Q 97.5 91.5, 102 96" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" />
          <path d="M110 96 Q 114.5 91.5, 119 96" stroke="${INK}" stroke-width="1.9" stroke-linecap="round" />
          <ellipse cx="89.5" cy="101" rx="4.8" ry="2.6" fill="${BLUSH}" opacity="0.66" />
          <ellipse cx="122.5" cy="101" rx="4.8" ry="2.6" fill="${BLUSH}" opacity="0.66" />
          <path d="M102.5 103.5 Q 106 107, 109.5 103.5" stroke="${INK}" stroke-width="1.7" stroke-linecap="round" />

          <!-- 圣诞红爱心热可可杯 -->
          <rect x="93" y="137" width="26" height="24" rx="6" fill="#cf5a4c" stroke="${INK}" stroke-width="1.7" />
          <path d="M119 143 C 126 143, 126 154, 119 154" stroke="${INK}" stroke-width="1.7" />
          <path d="M106 147 C 104 144.5, 101 146, 102.5 148.5 C 104 150.5, 106 152, 106 152 C 106 152, 108 150.5, 109.5 148.5 C 111 146, 108 144.5, 106 147 Z" fill="#fff5e4" />
          <circle cx="91" cy="149" r="5.2" fill="${SKIN}" stroke="${INK}" stroke-width="1.5" />
          <circle cx="121" cy="149" r="5.2" fill="${SKIN}" stroke="${INK}" stroke-width="1.5" />

          <g class="float-slow" stroke="#dfae70" stroke-width="1.6" stroke-linecap="round" opacity="0.86">
            <path d="M102 132 C 99 126, 105 122, 102 117" />
            <path d="M111 132 C 108 126, 114 122, 111 117" />
          </g>
        </g>

        <line x1="42" y1="170" x2="238" y2="170" stroke="#c3b196" stroke-width="1.7" stroke-linecap="round" />
      </svg>
    `,

    // 2026：丰盈大波浪长发 + 柔软厚刘海 + 小金皇冠 + 白毛边圣诞红斗篷的主角女孩
    now: `
      <svg viewBox="0 0 280 205" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g class="sway-gentle">
          <path d="M38 166 L 58 116 L 78 166 Z" fill="#70947b" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M44 140 L 58 103 L 72 140 Z" fill="#86aa90" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
          <line x1="58" y1="166" x2="58" y2="176" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" />
          <path class="twinkle-star" d="M58 91 L59.8 96.2 L65 98 L59.8 99.8 L58 105 L56.2 99.8 L51 98 L56.2 96.2 Z" fill="#ebb95d" />
          <circle cx="53" cy="130" r="2.7" fill="#d4594c" />
          <circle cx="63" cy="146" r="2.7" fill="#f5cc74" />
          <circle cx="50" cy="154" r="2.4" fill="#fff8ea" />
        </g>

        <g>
          <rect x="206" y="146" width="28" height="25" rx="5" fill="#de7264" stroke="${INK}" stroke-width="1.6" />
          <line x1="220" y1="146" x2="220" y2="171" stroke="#fae5b4" stroke-width="3.2" />
          <line x1="206" y1="158" x2="234" y2="158" stroke="#fae5b4" stroke-width="3.2" />
          <path d="M220 146 C 213 137, 207 142, 214 146 M 220 146 C 227 137, 233 142, 226 146" stroke="#e8ba62" stroke-width="1.9" stroke-linecap="round" />
        </g>

        <path class="twinkle-star" d="M202 42 L204.5 49.5 L212 52 L204.5 54.5 L202 62 L199.5 54.5 L192 52 L199.5 49.5 Z" fill="#e9b85b" />
        <path class="twinkle-star" d="M84 44 L85.6 48.6 L90 50 L85.6 51.4 L84 56 L82.4 51.4 L78 50 L82.4 48.6 Z" fill="#d96759" style="animation-delay:0.6s" />
        <circle cx="226" cy="84" r="2.5" fill="#e9b85b" opacity="0.85" />
        <circle cx="90" cy="78" r="2.2" fill="#82a58c" opacity="0.75" />

        <g class="float-slow">
          <!-- 超蓬松温柔大波浪栗色长发后层 -->
          <path d="M98 84 C 88 108, 90 142, 106 160 L 176 160 C 192 142, 194 108, 184 84 C 180 54, 162 46, 141 46 C 120 46, 102 54, 98 84 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />

          <!-- 奶油针织裙摆 -->
          <path d="M110 134 L 172 134 L 180 175 L 102 175 Z" fill="#fffaf0" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />

          <!-- 白绒边圣诞红斗篷 + 金色蝴蝶结 -->
          <path d="M112 116 C 122 110, 160 110, 170 116 L 182 147 C 166 155, 116 155, 100 147 Z" fill="#cf5346" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M101 147 C 118 156, 164 156, 181 147" stroke="#fffdf8" stroke-width="6.5" stroke-linecap="round" />
          <path d="M101 147 C 118 156, 164 156, 181 147" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" opacity="0.55" />
          <path d="M122 116 Q 141 126, 160 116" stroke="#fffdf8" stroke-width="7" stroke-linecap="round" />
          <path d="M141 122 C 134 116, 129 122, 136 125 M 141 122 C 148 116, 153 122, 146 125" fill="#f0c46c" stroke="${INK}" stroke-width="1.2" />

          <!-- 糯米团子甜美脸庞 -->
          <path d="M114 89 C 114 69, 125 63, 141 63 C 157 63, 168 69, 168 89 C 168 107, 157 115, 141 115 C 125 115, 114 107, 114 89 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" />

          <!-- 蓬松丰盈空气刘海 + 温柔贴脸长鬓发 -->
          <path d="M104 86 C 104 53, 121 46, 141 46 C 161 46, 178 53, 178 86 C 178 104, 174 117, 166 122 C 169 109, 168 95, 165 86 C 159 88, 154 87, 150 80 C 146 88, 140 89, 136 81 C 132 88, 126 88, 122 81 C 119 87, 116 88, 114 86 C 112 95, 111 109, 114 122 C 107 117, 104 104, 104 86 Z" fill="${HAIR}" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
          <!-- 发顶柔和高光 -->
          <path d="M124 59 Q 134 55, 143 58 M 151 58 Q 158 57, 162 61" stroke="${HAIR_LIGHT}" stroke-width="2" stroke-linecap="round" opacity="0.7" />

          <!-- 精致小生日金皇冠（稳稳戴在蓬松头顶） -->
          <path d="M127 50 L 130 36 L 137 44 L 142 33 L 147 44 L 154 37 L 152 50 Z" fill="#f0c56c" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
          <circle cx="142" cy="32" r="2.2" fill="#dc5f50" />
          <circle cx="130" cy="35" r="1.6" fill="#fff7e2" />
          <circle cx="154" cy="36" r="1.6" fill="#fff7e2" />

          <!-- 超甜治愈大笑眼 + 粉扑扑腮红 -->
          <path d="M126 92 Q 130.5 87.5, 135 92" stroke="${INK}" stroke-width="2" stroke-linecap="round" />
          <path d="M147 92 Q 151.5 87.5, 156 92" stroke="${INK}" stroke-width="2" stroke-linecap="round" />
          <ellipse cx="122" cy="98.5" rx="5.2" ry="2.8" fill="${BLUSH}" opacity="0.72" />
          <ellipse cx="160" cy="98.5" rx="5.2" ry="2.8" fill="${BLUSH}" opacity="0.72" />
          <path d="M135.5 100 Q 141 106, 146.5 100" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />

          <!-- 双手捧着发光小金星 -->
          <circle cx="132" cy="139" r="5" fill="${SKIN}" stroke="${INK}" stroke-width="1.5" />
          <circle cx="150" cy="139" r="5" fill="${SKIN}" stroke="${INK}" stroke-width="1.5" />
          <path class="twinkle-star" d="M141 125 L143.6 132.8 L151.5 135.5 L143.6 138.2 L141 146 L138.4 138.2 L130.5 135.5 L138.4 132.8 Z" fill="#ffe08c" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" />
        </g>

        <path d="M36 176 Q 140 168, 244 176" stroke="#c3b298" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    `,
  };

  /**
   * 超萌手绘绘本：胖团子圣诞老人骑着红鼻子小驯鹿飞过雪夜送礼盒！
   */
  const santaSVG = `
    <svg viewBox="0 0 235 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="rudolphNoseGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff8a7a" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#ff8a7a" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- 底部柔和投影（腾空飞跃时轻盈淡淡的） -->
      <ellipse cx="118" cy="174" rx="68" ry="8" fill="#081012" opacity="0.28" />

      <!-- 鞍后鼓鼓的麻布礼物袋（露出一根可爱拐杖糖和一颗小金星） -->
      <g>
        <path d="M52 78 L 43 60 C 40 53, 49 48, 53 54" stroke="#fffdf8" stroke-width="6" stroke-linecap="round" />
        <path d="M52 78 L 43 60 C 40 53, 49 48, 53 54" stroke="#d45548" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 5" />
        <path d="M52 78 L 43 60 C 40 53, 49 48, 53 54" stroke="${INK}" stroke-width="1.2" stroke-linecap="round" opacity="0.45" />
        <path class="twinkle-star" d="M62 56 L63.8 60.8 L68.8 62.5 L63.8 64.2 L62 69 L60.2 64.2 L55.2 62.5 L60.2 60.8 Z" fill="#f7d37a" />
        <path d="M36 96 C 27 80, 39 66, 61 72 C 72 75, 76 92, 70 112 C 65 126, 44 126, 36 112 C 33 106, 34 100, 36 96 Z" fill="#d9ad76" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
        <path d="M47 72 Q 56 75, 64 71" stroke="#cf4f42" stroke-width="2.6" stroke-linecap="round" />
      </g>

      <!-- ==================== 软萌小驯鹿主体（面向右侧欢快飞跃） ==================== -->
      <g>
        <!-- 后侧两条飞奔小鹿腿 -->
        <path d="M84 134 C 76 146, 64 152, 54 150" stroke="#a67047" stroke-width="10" stroke-linecap="round" />
        <path d="M84 134 C 76 146, 64 152, 54 150" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="53" cy="150" r="5" fill="#4f3528" stroke="${INK}" stroke-width="1.5" />

        <path d="M148 132 C 160 138, 170 136, 178 128" stroke="#a67047" stroke-width="10" stroke-linecap="round" />
        <path d="M148 132 C 160 138, 170 136, 178 128" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="179" cy="127" r="5" fill="#4f3528" stroke="${INK}" stroke-width="1.5" />

        <!-- 翘起来的软绵绵奶油小尾巴 -->
        <path d="M62 114 C 50 107, 46 116, 54 123 C 58 126, 63 122, 64 118 Z" fill="#fff6e6" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />

        <!-- 胖乎乎焦糖色驯鹿身体 + 奶油小肚皮 -->
        <path d="M62 114 C 60 97, 82 93, 114 95 C 142 97, 160 102, 162 118 C 164 134, 146 143, 112 143 C 78 143, 63 132, 62 114 Z" fill="#c98e5c" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
        <path d="M82 135 C 94 142, 130 142, 146 134 C 134 128, 96 128, 82 135 Z" fill="#f7e3c6" opacity="0.92" />

        <!-- 前侧两条欢快腾跃的小鹿腿 -->
        <path d="M92 136 C 85 150, 74 160, 64 162" stroke="#c98e5c" stroke-width="11" stroke-linecap="round" />
        <path d="M92 136 C 85 150, 74 160, 64 162" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
        <ellipse cx="63" cy="162" rx="6" ry="4.5" fill="#4f3528" stroke="${INK}" stroke-width="1.5" />

        <path d="M142 136 C 154 146, 168 150, 180 145" stroke="#c98e5c" stroke-width="11" stroke-linecap="round" />
        <path d="M142 136 C 154 146, 168 150, 180 145" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
        <ellipse cx="182" cy="144" rx="6" ry="4.5" fill="#4f3528" stroke="${INK}" stroke-width="1.5" />

        <!-- 鹿背上铺着的圣诞红金小鞍毯 -->
        <path d="M80 96 C 96 92, 122 93, 134 98 L 130 120 C 114 124, 92 124, 78 118 Z" fill="#cf4e41" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" />
        <path d="M80 114 C 95 119, 115 119, 129 115" stroke="#f3ca74" stroke-width="2.5" stroke-linecap="round" />

        <!-- 驯鹿脖子与头 -->
        <path d="M140 105 C 142 90, 148 80, 158 78 C 168 77, 174 86, 172 104 C 170 116, 160 122, 150 120 Z" fill="#c98e5c" stroke="${INK}" stroke-width="1.8" />

        <!-- 迎风飘动的小驯鹿松绿红边围巾 + 金铃铛 -->
        <path d="M141 102 Q 158 109, 173 101" stroke="#6d9378" stroke-width="9" stroke-linecap="round" />
        <path d="M141 102 Q 158 109, 173 101" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" fill="none" />
        <path d="M145 106 C 134 114, 124 118, 117 115" stroke="#6d9378" stroke-width="7" stroke-linecap="round" />
        <circle cx="163" cy="109" r="4.8" fill="#f4cb6e" stroke="${INK}" stroke-width="1.4" />
        <line x1="160" y1="110" x2="166" y2="110" stroke="${INK}" stroke-width="1.1" />

        <!-- 萌萌分支小鹿角（挂着一颗闪烁小金星！） -->
        <g stroke="#77513a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M158 64 C 154 50, 146 42, 140 40 M 151 50 L 154 41" />
          <path d="M172 62 C 178 48, 188 41, 195 40 M 181 49 L 180 39 M 186 46 L 194 48" />
        </g>
        <path class="twinkle-star" d="M196 42 L197.5 46 L201.5 47.5 L197.5 49 L196 53 L194.5 49 L190.5 47.5 L194.5 46 Z" fill="#ffe18c" />

        <!-- 软萌翘起的小鹿耳朵 -->
        <path d="M152 68 C 141 61, 136 69, 144 76 C 148 79, 153 75, 154 71 Z" fill="#c98e5c" stroke="${INK}" stroke-width="1.6" />
        <path d="M149 69 C 144 66, 142 70, 146 73" stroke="#f4c7bc" stroke-width="2.4" stroke-linecap="round" />

        <!-- 驯鹿圆滚滚软萌小脑袋 -->
        <path d="M150 74 C 152 60, 174 58, 186 68 C 198 74, 206 82, 202 92 C 198 100, 182 102, 166 100 C 154 98, 148 88, 150 74 Z" fill="#c98e5c" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
        <!-- 奶油色小嘴巴区域 -->
        <path d="M178 78 C 192 78, 203 83, 201 91 C 199 98, 186 100, 176 96 C 172 93, 172 82, 178 78 Z" fill="#f7e3c6" />

        <!-- 发光的鲁道夫小红鼻头 -->
        <circle cx="202" cy="83" r="12" fill="url(#rudolphNoseGlow)" />
        <circle cx="202" cy="83" r="6" fill="#e55648" stroke="${INK}" stroke-width="1.5" />
        <circle cx="200.2" cy="81" r="1.8" fill="#ffede8" />

        <!-- 小驯鹿亮晶晶大眼 + 粉腮红 + 开心笑嘴 -->
        <ellipse cx="172" cy="79" rx="3.4" ry="4.1" fill="#3f2a21" />
        <circle cx="171" cy="77.4" r="1.4" fill="#ffffff" />
        <circle cx="173" cy="80.6" r="0.65" fill="#ffffff" />
        <ellipse cx="169" cy="87" rx="4.8" ry="2.7" fill="${BLUSH}" opacity="0.68" />
        <path d="M184 91 Q 189 95, 194 91" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />
      </g>

      <!-- ==================== 骑在驯鹿背上的超萌Q版圣诞爷爷 ==================== -->
      <g>
        <!-- 垂在鞍侧的小圆短靴 -->
        <ellipse cx="107" cy="116" rx="9" ry="6" fill="#4f3528" stroke="${INK}" stroke-width="1.7" />

        <!-- 胖团子圣诞红外套身体 -->
        <path d="M77 74 C 73 90, 77 108, 89 111 L 122 111 C 134 108, 136 90, 131 74 C 125 64, 83 64, 77 74 Z" fill="#d45043" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
        <!-- 蓬松白毛边下摆与小皮带 -->
        <path d="M78 106 C 90 113, 118 113, 130 106" stroke="#fffdf8" stroke-width="6.5" stroke-linecap="round" />
        <path d="M77 92 Q 104 98, 131 92" stroke="#5b3c2e" stroke-width="5.8" stroke-linecap="round" />
        <rect x="99" y="88.5" width="11" height="9.5" rx="2.5" fill="#f3c86f" stroke="${INK}" stroke-width="1.4" />

        <!-- 牵着小驯鹿缰绳的手臂 -->
        <path d="M126 82 C 136 82, 144 85, 149 87" stroke="#d45043" stroke-width="9.5" stroke-linecap="round" />
        <path d="M126 82 C 136 82, 144 85, 149 87" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />
        <!-- 棕色细缰绳连向驯鹿颈圈 -->
        <path d="M150 87 Q 160 95, 174 96" stroke="#7d533a" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="150" cy="87" r="5.2" fill="#fffdf8" stroke="${INK}" stroke-width="1.4" />

        <!-- 另一只开心挥手打招呼的小手臂！ -->
        <path d="M80 78 C 70 72, 66 64, 68 56" stroke="#d45043" stroke-width="9.5" stroke-linecap="round" />
        <path d="M80 78 C 70 72, 66 64, 68 56" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" />
        <circle cx="68" cy="54" r="5.6" fill="#fffdf8" stroke="${INK}" stroke-width="1.4" />

        <!-- 圆滚滚圣诞爷爷小脸 -->
        <path d="M82 54 C 82 36, 91 31, 105 31 C 119 31, 128 36, 128 54 C 128 69, 119 76, 105 76 C 91 76, 82 69, 82 54 Z" fill="${SKIN}" stroke="${INK}" stroke-width="1.8" />

        <!-- 云朵大白胡子与翘翘小胡须 -->
        <path d="M81 58 C 76 68, 82 80, 93 82 C 98 88, 114 88, 119 82 C 130 80, 134 68, 129 58 C 123 63, 114 64, 105 62 C 96 64, 87 63, 81 58 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
        <path d="M90 62 C 93 68, 101 67, 105 62 C 109 67, 117 68, 120 62 C 115 58, 109 58, 105 60 C 101 58, 95 58, 90 62 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" />

        <!-- 粉嫩腮红 + 闪亮小红鼻头 -->
        <ellipse cx="90" cy="57" rx="4.6" ry="2.7" fill="${BLUSH}" opacity="0.72" />
        <ellipse cx="121" cy="57" rx="4.6" ry="2.7" fill="${BLUSH}" opacity="0.72" />
        <circle cx="106" cy="57" r="4.2" fill="#e87467" stroke="${INK}" stroke-width="1.3" />
        <circle cx="104.6" cy="55.6" r="1.2" fill="#ffece8" />

        <!-- 笑眯眯弯眼 + 精致小金边圆眼镜 -->
        <path d="M92 50 Q 96 46.5, 100 50" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
        <path d="M111 50 Q 115 46.5, 119 50" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" />
        <g stroke="#e0b25c" stroke-width="1.4" fill="rgba(255, 250, 236, 0.24)">
          <circle cx="96" cy="50.5" r="6.4" />
          <circle cx="115" cy="50.5" r="6.4" />
          <path d="M102.4 50.5 Q 105.5 49, 108.6 50.5" fill="none" />
        </g>

        <!-- 迎风向后飘扬的圣诞红帽 + 云朵白毛檐 + 冬青果 + 大白球 -->
        <path d="M82 39 C 80 16, 112 8, 126 24 C 130 29, 130 35, 128 40 L 82 39 Z" fill="#d45043" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" />
        <!-- 向左后方迎风飘起的帽尖与大毛球 -->
        <path d="M84 30 C 70 22, 62 28, 60 36 C 68 34, 76 35, 83 38 Z" fill="#d45043" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" />
        <circle cx="57" cy="37" r="7" fill="#fffdf8" stroke="${INK}" stroke-width="1.6" />
        <!-- 云朵白帽檐 -->
        <path d="M79 39 C 77 34, 84 30, 90 33 C 96 30, 105 30, 110 33 C 116 30, 124 31, 129 34 C 133 37, 132 43, 125 43 C 115 45, 92 45, 83 43 C 79 42, 78 41, 79 39 Z" fill="#fffdf8" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" />
        <!-- 冬青叶小红果 -->
        <path d="M116 36 C 120 30, 126 32, 124 37 C 121 39, 118 38, 116 36 Z" fill="#73987d" stroke="${INK}" stroke-width="1" />
        <circle cx="117" cy="38" r="2.4" fill="#cf4d40" stroke="${INK}" stroke-width="0.9" />
      </g>
    </svg>
  `;

  /**
   * 圣诞老人留下的精致手绘圣诞礼盒
   */
  const giftBoxSVG = `
    <svg viewBox="0 0 180 175" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="giftGlowGrad" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#ffe5a3" stop-opacity="0.58" />
          <stop offset="65%" stop-color="#f2b65a" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#f2b65a" stop-opacity="0" />
        </radialGradient>
      </defs>

      <circle cx="90" cy="96" r="72" fill="url(#giftGlowGrad)" />
      <ellipse cx="90" cy="154" rx="54" ry="10" fill="#081012" opacity="0.4" />

      <g id="giftBodyGroup">
        <rect x="40" y="78" width="100" height="74" rx="12" fill="#cf5245" stroke="${INK}" stroke-width="2.1" />
        <circle cx="56" cy="98" r="2.2" fill="#f7dba0" opacity="0.55" />
        <circle cx="124" cy="98" r="2.2" fill="#f7dba0" opacity="0.55" />
        <circle cx="56" cy="134" r="2.2" fill="#f7dba0" opacity="0.55" />
        <circle cx="124" cy="134" r="2.2" fill="#f7dba0" opacity="0.55" />
        <circle cx="66" cy="116" r="1.8" fill="#fff6e0" opacity="0.45" />
        <circle cx="114" cy="116" r="1.8" fill="#fff6e0" opacity="0.45" />
        <rect x="81" y="78" width="18" height="74" fill="#f3cb77" stroke="${INK}" stroke-width="1.6" />
        <rect x="40" y="109" width="100" height="14" fill="#f3cb77" stroke="${INK}" stroke-width="1.5" />
        <g transform="rotate(11 106 106)">
          <rect x="103" y="96" width="22" height="28" rx="4" fill="#fffaf0" stroke="${INK}" stroke-width="1.5" />
          <circle cx="114" cy="101.5" r="1.6" fill="#cf5245" />
          <path d="M114 109 L115.4 112.4 L119 113.8 L115.4 115.2 L114 118.6 L112.6 115.2 L109 113.8 L112.6 112.4 Z" fill="#e5b65c" />
        </g>
      </g>

      <g id="giftLidGroup">
        <rect x="33" y="60" width="114" height="24" rx="8" fill="#dc5e50" stroke="${INK}" stroke-width="2.1" />
        <rect x="81" y="60" width="18" height="24" fill="#f5d182" stroke="${INK}" stroke-width="1.6" />
        <path d="M90 60 C 74 42, 54 44, 58 58 C 61 66, 78 65, 90 60 Z" fill="#f3cb77" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
        <path d="M90 60 C 106 42, 126 44, 122 58 C 119 66, 102 65, 90 60 Z" fill="#f3cb77" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round" />
        <circle cx="90" cy="59" r="6.5" fill="#e8ba5d" stroke="${INK}" stroke-width="1.8" />
        <path d="M77 61 C 69 55, 62 57, 62 62 C 68 65, 73 64, 77 61 Z" fill="#74987e" stroke="${INK}" stroke-width="1.2" />
        <circle cx="77" cy="62" r="2.8" fill="#c94b3f" stroke="${INK}" stroke-width="1" />
      </g>

      <path class="twinkle-star" d="M36 42 L38 47 L43 49 L38 51 L36 56 L34 51 L29 49 L34 47 Z" fill="#ffe194" />
      <path class="twinkle-star" d="M146 38 L147.8 42.5 L152.5 44.3 L147.8 46.1 L146 50.6 L144.2 46.1 L139.5 44.3 L144.2 42.5 Z" fill="#ffe194" style="animation-delay:0.7s" />
    </svg>
  `;

  return {
    pineGarlandSVG,
    letterWreathSVG,
    candleSVG,
    santaSVG,
    giftBoxSVG,
    milestones,
  };
})();
