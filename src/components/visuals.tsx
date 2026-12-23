import type { Section } from "@/lib/model";

const paths: Record<Section, string> = {
  dashboard: "M3 3h8v8H3z M15 3h6v5h-6z M15 12h6v9h-6z M3 15h8v6H3z",
  wallet: "M20 8V5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14V8H6a2 2 0 0 1 0-4 M20 12h-5a2 2 0 0 0 0 4h5",
  transactions: "M3 8h17 M16 4l4 4-4 4 M21 16H4 M8 12l-4 4 4 4",
  goals: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0z M13 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0z",
  academy: "M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z M12 7v14",
  challenges: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.6l6.2-.9z",
  analytics: "M4 20V4 M4 20h17 M8 16v-4 M13 16V8 M18 16V5",
  profile: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2",
};
export function SectionIcon({ section }: { section: Section }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0"><path d={paths[section]} /></svg>;
}

export function WalletIllustration() {
  return <svg aria-hidden="true" viewBox="0 0 340 235" className="wallet-art hidden w-full md:block">
    <defs>
      <linearGradient id="walletBody" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a7f3d0"/><stop offset=".48" stopColor="#34d399"/><stop offset="1" stopColor="#059669"/></linearGradient>
      <linearGradient id="walletFlap" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#6ee7b7"/><stop offset="1" stopColor="#047857"/></linearGradient>
      <linearGradient id="coin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e1fff2"/><stop offset=".55" stopColor="#6ee7b7"/><stop offset="1" stopColor="#10b981"/></linearGradient>
      <radialGradient id="halo"><stop stopColor="#34d399" stopOpacity=".32"/><stop offset="1" stopColor="#34d399" stopOpacity="0"/></radialGradient>
      <filter id="walletShadow" x="-40%" y="-40%" width="180%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    </defs>
    <ellipse cx="176" cy="122" rx="160" ry="110" fill="url(#halo)"/>
    <g fill="none" stroke="#6ee7b7" strokeOpacity=".25">
      <ellipse cx="174" cy="123" rx="145" ry="76" transform="rotate(-16 174 123)" strokeDasharray="3 7"/>
      <ellipse cx="174" cy="123" rx="120" ry="96" transform="rotate(24 174 123)" strokeOpacity=".14"/>
    </g>
    <ellipse cx="172" cy="198" rx="90" ry="13" fill="#020c0a" opacity=".55" filter="url(#walletShadow)"/>
    <g className="wallet-float">
      <g transform="rotate(-8 173 122)">
        <rect x="87" y="72" width="163" height="112" rx="19" fill="#047857"/>
        <path d="M99 79l120-30c8-2 15 3 17 11l4 22z" fill="#a7f3d0" stroke="#d1fae5" strokeWidth="2"/>
        <path d="M108 80l110-26" stroke="#059669" strokeWidth="2" opacity=".5"/>
        <rect x="83" y="78" width="166" height="108" rx="19" fill="url(#walletBody)" stroke="#a7f3d0" strokeWidth="1.5"/>
        <path d="M96 91h137 M96 173h137" stroke="#d1fae5" strokeOpacity=".55" strokeDasharray="3 4"/>
        <rect x="203" y="113" width="54" height="34" rx="10" fill="url(#walletFlap)" stroke="#a7f3d0"/>
        <circle cx="219" cy="130" r="5" fill="#d1fae5"/>
      </g>
    </g>
    <g className="coin-float">
      <circle cx="258" cy="57" r="22" fill="#047857"/>
      <circle cx="256" cy="54" r="22" fill="url(#coin)" stroke="#d1fae5" strokeWidth="1.5"/>
      <circle cx="256" cy="54" r="16" fill="none" stroke="#059669" strokeOpacity=".6"/>
      <path d="M250 59l12-12 M251 47h11v11" fill="none" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <g fill="#a7f3d0"><circle cx="55" cy="105" r="3"/><circle cx="288" cy="153" r="3"/><path d="M70 53l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></g>
  </svg>;
}
