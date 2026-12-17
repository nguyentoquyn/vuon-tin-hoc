// All pivots use the same viewBox. Left and right are the viewer's sides.
// No fragment IDs, so several copies can share a page or an Astro island.
export default function BipArt(){
  return <svg className="bip-art" viewBox="0 0 160 160" aria-hidden="true"
    fill="none" stroke="#112634" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <ellipse className="bip-shadow" cx="80" cy="149" rx="48" ry="8" fill="#081921" fillOpacity=".32" stroke="none"/>
    <g className="bip-body">
      <g className="bip-leg-l bip-foot-l">
        <path d="M64 122v16" strokeWidth="16"/>
        <path d="M64 126v10" stroke="#5d9293" strokeWidth="7"/>
        <path d="M74 146q0 4-5 4H44q-6 0-5-6 2-12 16-12h12q7 0 7 14Z" fill="#ff9b38"/>
        <path d="M43 144h27" stroke="#c95728" strokeWidth="3"/>
        <path d="M48 139q3-3 9-3" stroke="#ffe99e" strokeWidth="3"/>
      </g>
      <g className="bip-leg-r bip-foot-r">
        <path d="M96 122v16" strokeWidth="16"/>
        <path d="M96 126v10" stroke="#5d9293" strokeWidth="7"/>
        <path d="M86 146q0 4 5 4h25q6 0 5-6-2-12-16-12H93q-7 0-7 14Z" fill="#ff9b38"/>
        <path d="M90 144h27" stroke="#c95728" strokeWidth="3"/>
        <path d="M95 136h8" stroke="#ffe99e" strokeWidth="3"/>
      </g>
      <g className="bip-torso">
        <path d="M54 90h52l-1 23q-1 17-16 17H71q-15 0-16-17Z" fill="#e47232"/>
        <path d="M58 96h44l-2 18q-1 10-11 10H71q-10 0-11-10Z" fill="#fff1cb" stroke="none"/>
        <path d="M60 100q20 4 40 0" stroke="#f1b761" strokeWidth="5"/>
        <rect x="67" y="104" width="26" height="18" rx="8" fill="#1d404a" strokeWidth="2.5"/>
        <path className="bip-heart" fill="#83ffce" stroke="none" d="M80 119l-6-6a3.8 3.8 0 0 1 6-4 3.8 3.8 0 0 1 6 4Z"/>
      </g>
      <g className="bip-head">
        <g className="bip-sprout bip-leaves">
          <path d="M80 31q0-12 8-17" strokeWidth="7"/>
          <path d="M80 31q0-12 8-17" stroke="#78d877" strokeWidth="3"/>
          <path d="M80 22Q76 6 51 9q3 20 29 13Z" fill="#60d88c" strokeWidth="3.5"/>
          <path d="M81 22Q83 1 110 4q-4 22-29 18Z" fill="#b6ed68" strokeWidth="3.5"/>
          <path d="M88 15q4-5 11-6" stroke="#efffb3" strokeWidth="3"/>
        </g>
        <path d="M68 32q0-6 6-6h12q6 0 6 6" fill="#f89436" strokeWidth="3"/>
        <rect x="14" y="51" width="132" height="32" rx="10" fill="#427781"/>
        <path d="M19 61v10m122-10v10" stroke="#99efe0" strokeWidth="3"/>
        <path d="M24 54Q25 34 48 32q32-3 64 0 23 2 24 22l1 20q0 22-23 24-34 3-68 0-23-2-23-24Z" fill="#e56c2b"/>
        <path d="M26 55q1-19 22-21 32-3 64 0 20 2 22 21v14q0 20-21 22-33 3-66 0-21-2-21-22Z" fill="#ffb43c" stroke="none"/>
        <path d="M32 48q4-10 20-10l12-1m9 0h5" stroke="#fff3ad" strokeWidth="4"/>
        <path d="M35 61q0-15 16-16 29-2 58 0 16 1 16 16v10q0 15-16 16-29 2-58 0-16-1-16-16Z" fill="#13323e"/>
        <path d="M40 64q0-14 13-14l35-1" stroke="#265163" strokeWidth="4"/>
        <g className="bip-display" stroke="#93ffe0" strokeWidth="5">
          <path className="bip-blush" d="M46 74h6m56 0h6" stroke="#ff9a78" strokeWidth="4"/>
          <g className="bip-expression bip-neutral">
            <g className="bip-eyes">
              <path d="M59 58v8m42-8v8" strokeWidth="10"/>
              <path d="M58 58h.1m42 0h.1" stroke="#f1fff2" strokeWidth="4"/>
            </g>
            <path d="M73 70q7 8 14 0" strokeWidth="4"/>
          </g>
          <g className="bip-expression bip-happy" display="none">
            <path d="M51 65q8-15 16 0m26 0q8-15 16 0" strokeWidth="6"/>
            <path d="M72 69h16q-1 10-8 10t-8-10Z" fill="#93ffe0" stroke="none"/>
          </g>
          <g className="bip-expression bip-wink" display="none">
            <path d="M59 58v8" strokeWidth="10"/>
            <path d="m106 57-11 5 11 4M73 70q6 8 16-2"/>
          </g>
          <g className="bip-expression bip-wow" display="none">
            <path d="M59 58v9m42-9v9" strokeWidth="13"/>
            <circle cx="80" cy="71" r="5" strokeWidth="4"/>
          </g>
          <g className="bip-expression bip-sleep" display="none">
            <path d="M52 64q7 7 14 0m28 0q7 7 14 0M77 73h6"/>
          </g>
          <g className="bip-expression bip-sad" display="none">
            <path d="m50 61 14-5m32 0 14 5M60 64v3m40-3v3M74 75q6-6 12 0"/>
          </g>
          <g className="bip-expression bip-focus" display="none">
            <path d="m51 57 15 4m28 0 15-4M59 61v5m42-5v5M75 73h10"/>
          </g>
          <g className="bip-expression bip-stars" display="none">
            <path d="m59 50 4 8 8 3-8 4-4 8-4-8-8-4 8-3Zm42 0 4 8 8 3-8 4-4 8-4-8-8-4 8-3Z" fill="#ffdc68" stroke="none"/>
            <path d="M74 70q6 9 12 0"/>
          </g>
          <g className="bip-expression bip-think" display="none">
            <path d="M54 55h11m30 12h11M76 74l8-2"/>
            <path d="M61 64v2m42-9v2" strokeWidth="8"/>
          </g>
          <g className="bip-expression bip-love" display="none">
            <path d="m59 72-9-10a6 6 0 0 1 9-7 6 6 0 0 1 9 7Zm42 0-9-10a6 6 0 0 1 9-7 6 6 0 0 1 9 7Z" fill="#ff8b99" stroke="none"/>
            <path d="M74 70q6 9 12 0"/>
          </g>
        </g>
      </g>
      <g className="bip-arm-l">
        <path d="M50 104q-13 0-19 14" strokeWidth="17"/>
        <path d="M50 104q-13 0-19 14" stroke="#74b1ae" strokeWidth="9"/>
        <path d="m39 101 5 9" strokeWidth="3"/>
        <g className="bip-hand-l">
          <path d="M39 118q3 9-4 16l-7-3 2-7-5-2-4 6-6-5q2-11 12-11Z" fill="#ffae41"/>
          <path d="m28 111 11 5" stroke="#ffedbe" strokeWidth="4"/>
        </g>
      </g>
      <g className="bip-arm-r">
        <path d="M110 104q13 0 19 14" strokeWidth="17"/>
        <path d="M110 104q13 0 19 14" stroke="#74b1ae" strokeWidth="9"/>
        <path d="m121 101-5 9" strokeWidth="3"/>
        <g className="bip-hand-r">
          <path d="M121 118q-3 9 4 16l7-3-2-7 5-2 4 6 6-5q-2-11-12-11Z" fill="#ffae41"/>
          <path d="m132 111-11 5" stroke="#ffedbe" strokeWidth="4"/>
        </g>
      </g>
    </g>
  </svg>;
}
