import React from "react";

export default function ImplantStory() {
  return (
    <section className="implant-story" aria-labelledby="implant-title">
      <div className="implant-copy">
        <p className="implant-kicker">REABILITAÇÃO ORAL · COM ATENÇÃO</p>
        <h2 id="implant-title">
          Um cuidado pensado <em>em cada detalhe.</em>
        </h2>
        <p>
          Próteses e implantes podem fazer parte da reabilitação oral. Cada
          possibilidade é conversada e avaliada individualmente, com atenção às
          necessidades de cada paciente.
        </p>
        <div className="implant-caption">
          <span>01</span> Conheça os componentes de forma ilustrativa
        </div>
      </div>
      <div className="implant-visual">
        <div className="implant-stage" aria-hidden="true">
          <div className="implant-orbit implant-orbit-one" />
          <div className="implant-orbit implant-orbit-two" />
          <svg className="implant-art" viewBox="0 0 320 500" fill="none">
            <defs>
              <linearGradient
                id="implant-metal"
                x1="80"
                y1="0"
                x2="250"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#6e929d" />
                <stop offset=".48" stopColor="#e1f2ed" />
                <stop offset="1" stopColor="#779ca5" />
              </linearGradient>
              <linearGradient
                id="implant-ceramic"
                x1="75"
                y1="0"
                x2="250"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#c9dcd5" />
                <stop offset=".48" stopColor="#fffaf0" />
                <stop offset="1" stopColor="#c5dbd4" />
              </linearGradient>
            </defs>
            <g className="implant-crown">
              <path
                d="M94 77c8-24 27-34 49-27 11 4 23 4 34 0 22-7 41 3 49 27 7 21-2 45-12 65-8 15-12 29-18 46-4 13-11 21-22 22h-28c-11-1-18-9-22-22-6-17-10-31-18-46-10-20-19-44-12-65Z"
                fill="url(#implant-ceramic)"
                stroke="#f9fff7"
                strokeWidth="2"
              />
              <path
                d="M115 83c6-12 14-16 25-14"
                stroke="#fff"
                strokeOpacity=".8"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
            <g className="implant-connector">
              <path
                d="M135 225h50l-5 35h-40l-5-35Z"
                fill="url(#implant-metal)"
                stroke="#cce5df"
                strokeWidth="2"
              />
              <path d="M143 260h34v18h-34z" fill="#c3dcd7" />
            </g>
            <g className="implant-root">
              <path
                d="M125 292h70l-8 139c-1 16-13 26-27 26s-26-10-27-26l-8-139Z"
                fill="url(#implant-metal)"
                stroke="#d3e9e2"
                strokeWidth="2"
              />
              <path
                d="m128 312 64-10m-62 28 60-10m-59 28 58-10m-57 28 56-10m-55 28 54-10m-53 28 52-10m-51 27 50-10m-46 26 42-9"
                stroke="#547d88"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
        <div
          className="implant-legend"
          aria-label="Componentes ilustrados: coroa, conexão e implante"
        >
          <span>
            <i /> Coroa
          </span>
          <span>
            <i /> Conexão
          </span>
          <span>
            <i /> Implante
          </span>
        </div>
        <p className="implant-disclaimer">
          Ilustração esquemática. O tratamento é definido após avaliação.
        </p>
      </div>
    </section>
  );
}
