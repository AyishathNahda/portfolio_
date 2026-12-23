import { useEffect, useRef } from "react";

function Spark({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      fill="#ffda63"
      strokeWidth="3.8"
      d="M0 -25Q4 -4 19 0Q4 4 0 25Q-4 4 -19 0Q-4 -4 0 -25Z"
    />
  );
}

export function Byte({ happy, curious }: { happy: boolean; curious: boolean }) {
  const eyes = useRef<SVGGElement>(null);
  useEffect(() => {
    let timer: number;
    function blink() {
      timer = window.setTimeout(
        () => {
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
            eyes.current?.animate(
              [{ scale: "1 1" }, { scale: "1 .06" }, { scale: "1 1" }],
              { duration: 175 },
            );
          blink();
        },
        2300 + Math.random() * 4200,
      );
    }
    blink();
    return () => clearTimeout(timer);
  }, []);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 500 500"
      stroke="#282344"
      strokeWidth="5.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="url(#shell)"
    >
      <defs>
        <linearGradient id="shell" x2=".22" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".58" stopColor="#fffaf7" />
          <stop offset=".81" stopColor="#e9e5ff" />
          <stop offset="1" stopColor="#aaa2e8" />
        </linearGradient>
        <linearGradient id="ear" x2=".3" y2="1">
          <stop stopColor="#eddfff" />
          <stop offset=".42" stopColor="#b6a3ff" />
          <stop offset="1" stopColor="#7053d1" />
        </linearGradient>
        <linearGradient id="pink" x2="0" y2="1">
          <stop stopColor="#ffbdd2" />
          <stop offset=".6" stopColor="#ff7896" />
          <stop offset="1" stopColor="#e34480" />
        </linearGradient>
        <linearGradient id="glass" x2=".15" y2="1">
          <stop stopColor="#45416e" />
          <stop offset=".45" stopColor="#191a36" />
          <stop offset="1" stopColor="#302956" />
        </linearGradient>
        <linearGradient id="led" x2="0" y2="1">
          <stop stopColor="#eaffff" />
          <stop offset="1" stopColor="#52f9ff" />
        </linearGradient>
        <filter id="glow" x="-100%" width="300%" y="-100%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <ellipse
        className="shade"
        cx="236"
        cy="467"
        rx="89"
        ry="11"
        fill="#443186"
        opacity=".23"
        stroke="none"
      />
      <Spark x={76} y={111} />
      <Spark x={425} y={165} s={0.72} />
      <Spark x={368} y={396} s={0.9} />
      <g className="hovercraft">
        <g className={happy ? "bounce" : ""}>
          <g transform="rotate(9 230 360)">
            <path fill="#554a87" d="M177 375h100v25q-48 42-100-1Z" />
            <path stroke="#78f6ff" d="M197 403q32 13 61-1" />
            <path d="M167 287C120 337 159 416 229 402C298 395 326 321 279 285Z" />
            <path
              fill="#aba0de"
              stroke="none"
              d="M161 304Q155 331 174 326L297 309L283 286Z"
            />
            <path
              stroke="#948aca"
              strokeWidth="3"
              fill="none"
              d="M173 326q-4 41 32 64"
            />
            <path
              d="M230 348C211 330 248 319 250 338C262 315 291 336 266 355L248 368Z"
              strokeWidth="4"
              fill="url(#pink)"
            />
            <path d="M236 338l3-2" stroke="white" />
            <path d="M137 308C117 302 80 348 87 376C94 400 135 370 146 333Q151 314 137 308Z" />
            <path d="M103 342l9-12" stroke="white" strokeWidth="8" />
          </g>
          <g className="nod">
            <g transform="rotate(-7 230 200)">
              <g className="sensor">
                <path strokeWidth="13" d="M205 97L189 40" />
                <path strokeWidth="4" stroke="#b79aff" d="M203 96L187 40" />
                <circle cx="187" cy="38" r="20" fill="url(#pink)" />
                <path stroke="white" d="M177 34q2-6 8-6" />
              </g>
              <rect
                x="178"
                y="77"
                width="56"
                height="30"
                rx="15"
                fill="url(#ear)"
              />
              <rect
                x="330"
                y="164"
                width="61"
                height="99"
                rx="30"
                fill="url(#ear)"
              />
              <path d="M81 204C81 108 151 83 237 83C333 83 370 132 370 214C370 291 321 312 233 312C138 312 81 286 81 204Z" />
              <path
                fill="#fff"
                stroke="none"
                d="M135 144C161 94 242 80 300 108Q193 105 135 144"
              />
              <path
                d="M105 165Q112 147 124 137"
                stroke="#d7d1ff"
                fill="none"
                strokeWidth="8"
              />
              <path
                d="M131 213C131 151 173 133 253 133C332 133 354 157 354 219C354 267 322 284 250 284C168 284 131 267 131 213Z"
                fill="#7869ac"
                strokeWidth="4"
              />
              <path
                d="M138 212C138 158 181 140 253 140C322 140 350 159 350 218C350 264 310 277 249 277C171 277 138 260 138 212Z"
                fill="url(#glass)"
                strokeWidth="4"
              />
              <path
                fill="#c2c1ff"
                opacity=".21"
                stroke="none"
                d="M149 205Q151 147 253 147H283Q225 160 201 201Z"
              />
              <path
                d="M164 178q9-11 24-15m10-4 5-1"
                stroke="#fff"
                opacity=".55"
                fill="none"
              />
              <g className="look">
                <g ref={eyes} style={{ transformOrigin: "248px 209px" }}>
                  {[198, 298].map((x, i) => (
                    <g
                      key={x}
                      transform={`translate(${x} ${curious && i ? -7 : 0})`}
                    >
                      {happy ? (
                        <path
                          d="M-15 216q15-32 30 0"
                          stroke="#83ffff"
                          strokeWidth="10"
                          fill="none"
                        />
                      ) : (
                        <>
                          <rect
                            x="-13"
                            y="187"
                            width="26"
                            height="46"
                            rx="13"
                            fill="cyan"
                            stroke="none"
                            filter="url(#glow)"
                            opacity=".6"
                          />
                          <rect
                            x="-12"
                            y="186"
                            width="24"
                            height="45"
                            rx="12"
                            fill="url(#led)"
                            stroke="none"
                          />
                        </>
                      )}
                    </g>
                  ))}
                </g>
                <path
                  d="M234 230q13 19 28 0"
                  stroke="#80faff"
                  strokeWidth="6"
                  fill="none"
                />
                {[178, 318].map((x) => (
                  <ellipse
                    key={x}
                    cx={x}
                    cy="238"
                    rx="13"
                    ry="6"
                    fill="#ff93b6"
                    stroke="none"
                  />
                ))}
              </g>
              <rect
                x="64"
                y="162"
                width="59"
                height="100"
                rx="29"
                fill="url(#ear)"
              />
              <rect
                x="55"
                y="174"
                width="46"
                height="75"
                rx="23"
                fill="url(#shell)"
                strokeWidth="4"
              />
              <rect
                x="68"
                y="192"
                width="16"
                height="39"
                rx="8"
                fill="url(#pink)"
                strokeWidth="3"
              />
              <path d="M135 269l6 7m4-10 6 7m4-10 6 7" strokeWidth="3" />
            </g>
          </g>
          <g className="wave" transform="translate(1)">
            <path
              d="M355 291q-9 11 4 20l21 9q16 6 21-12l6-15-44-16Z"
              fill="url(#ear)"
            />
            <path d="M358 284C341 273 327 240 342 236Q350 232 361 248C354 213 365 197 378 215L385 235C387 197 414 197 409 241C423 212 446 228 422 267Q410 303 380 296Z" />
            <path d="M361 248q20-1 20 18" fill="none" strokeWidth="4" />
            <path d="M433 208l13-14m-1 29 19-6" strokeWidth="6" />
          </g>
        </g>
      </g>
    </svg>
  );
}
