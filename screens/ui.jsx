/* ===== Colossus — shared UI primitives ===== */

/* ---- Lucide-style icon set (24x24, 2px stroke, round) ---- */
const ICONS = {
  arrowUpRight: "M7 17 17 7 M7 7 h10 v10",
  arrowDownLeft: "M17 7 7 17 M17 17 H7 V7",
  arrowLeftRight: "M8 3 4 7 l4 4 M4 7 h16 M16 21 l4-4-4-4 M20 17 H4",
  send: "M14.5 9.5 3 11l18-7-7 18-2.5-9.5z",
  creditCard: "M2 7 a2 2 0 0 1 2-2 h16 a2 2 0 0 1 2 2 v10 a2 2 0 0 1-2 2 H4 a2 2 0 0 1-2-2z M2 10 h20",
  snowflake: "M12 2v20 M4.5 6 19.5 18 M19.5 6 4.5 18 M12 5l3 2-3 2-3-2 3-2 M12 19l3-2-3-2-3 2 3 2",
  ban: "M5 5 a9 9 0 1 0 14 14 A9 9 0 0 0 5 5 z M5 5 19 19",
  key: "M15 9 a3 3 0 1 0-3 3 M12 12 3 21 m3-3 2 2 m1-5 2 2",
  sliders: "M4 8 h10 M18 8 h2 M4 16 h2 M10 16 h10 M14 6 v4 M6 14 v4",
  plus: "M12 5 v14 M5 12 h14",
  minus: "M5 12 h14",
  scan: "M3 7 V5 a2 2 0 0 1 2-2 h2 M17 3 h2 a2 2 0 0 1 2 2 v2 M21 17 v2 a2 2 0 0 1-2 2 h-2 M7 21 H5 a2 2 0 0 1-2-2 v-2 M3 12 h18",
  qr: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h2v2h-2z M18 14h2v2h-2z M14 18h2v2h-2z M18 18h2v2h-2z",
  barChart: "M3 21 h18 M7 21 V11 M12 21 V5 M17 21 V14",
  trash: "M4 7 h16 M9 7 V5 a1 1 0 0 1 1-1 h4 a1 1 0 0 1 1 1 v2 M6 7 l1 13 a1 1 0 0 0 1 1 h8 a1 1 0 0 0 1-1 l1-13",
  wallet: "M3 7 a2 2 0 0 1 2-2 h12 v4 M3 7 v10 a2 2 0 0 0 2 2 h14 a1 1 0 0 0 1-1 v-4 M3 7 h16 a1 1 0 0 1 1 1 v3 h-5 a2 2 0 0 0 0 4 h5",
  bank: "M3 10 12 4 21 10 M4 10 v8 M9 10 v8 M15 10 v8 M20 10 v8 M3 21 h18",
  chevronRight: "M9 6 l6 6-6 6",
  chevronLeft: "M15 6 l-6 6 6 6",
  chevronDown: "M6 9 l6 6 6-6",
  check: "M5 12 l4 4 L19 6",
  x: "M6 6 18 18 M18 6 6 18",
  receipt: "M5 3 v18 l2-1 2 1 2-1 2 1 2-1 2 1 V3 l-2 1-2-1-2 1-2-1-2 1z M8 8 h8 M8 12 h8 M8 16 h5",
  home: "M3 11 12 3 21 11 M5 9 v11 h14 V9",
  user: "M12 12 a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21 v-1 a6 6 0 0 1 12 0 v1",
  settings: "M12 15 a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19 12 a7 7 0 0 0-.1-1.3 l2-1.5-2-3.4-2.3 1 a7 7 0 0 0-2.3-1.3 L13.7 2 h-3.4 l-.3 2.5 a7 7 0 0 0-2.3 1.3 l-2.3-1-2 3.4 2 1.5 a7 7 0 0 0 0 2.6 l-2 1.5 2 3.4 2.3-1 a7 7 0 0 0 2.3 1.3 l.3 2.5 h3.4 l.3-2.5 a7 7 0 0 0 2.3-1.3 l2.3 1 2-3.4-2-1.5 A7 7 0 0 0 19 12z",
  shield: "M12 3 5 6 v6 c0 4 3 6.5 7 9 4-2.5 7-5 7-9 V6 l-7-3z M9 12 l2 2 4-4",
  clock: "M12 21 a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7 v5 l3 2",
  coins: "M9 14 a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M15 20 a5 5 0 0 0 0-10 M9 9 h.01",
  bell: "M6 9 a6 6 0 0 1 12 0 c0 5 2 6 2 6 H4 s2-1 2-6 M10 21 a2 2 0 0 0 4 0",
  nfc: "M4 9 a10 10 0 0 1 0 6 M8 7 a14 14 0 0 1 0 10 M12 5 a18 18 0 0 1 0 14 M16 8 a10 10 0 0 1 0 8",
  copy: "M9 9 h11 a1 1 0 0 1 1 1 v11 a1 1 0 0 1-1 1 H9 a1 1 0 0 1-1-1 V10 a1 1 0 0 1 1-1z M5 15 H4 a1 1 0 0 1-1-1 V4 a1 1 0 0 1 1-1 h10 a1 1 0 0 1 1 1 v1",
  eye: "M2 12 s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z M12 15 a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  terminal: "M5 5 h14 a1 1 0 0 1 1 1 v9 a1 1 0 0 1-1 1 H5 a1 1 0 0 1-1-1 V6 a1 1 0 0 1 1-1z M12 20 h5 M8 9 l3 2.5-3 2.5",
  fingerprint: "M12 4 a8 8 0 0 0-8 8 v3 M20 12 a8 8 0 0 0-8-8 M8 12 a4 4 0 0 1 8 0 v3 M12 12 v6 M16 14 v2 M8 16 v1",
  refresh: "M21 12 a9 9 0 1 1-3-6.7 M21 4 v4 h-4",
  download: "M12 4 v11 M7 11 l5 4 5-4 M5 20 h14",
};

function Icon({ name, size = 22, sw = 2, style }) {
  const d = ICONS[name];
  const parts = d ? d.split(" M").map((p, i) => (i === 0 ? p : "M" + p)) : [];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {parts.map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

/* Colossus mark (vector) */
function Mark({ size = 26, color = "currentColor", style }) {
  return (
    <svg width={size} height={size * (325 / 393)} viewBox="0 0 393 325" fill={color} style={style}>
      <path d="M196.5 241.164C86.7269 241.164 0 158.618 0 56.7935L0 0L53.3704 0L53.3704 56.7935C53.3704 129.143 112.806 187.793 196.5 187.793C280.194 187.793 339.63 129.143 339.63 56.7935L339.63 0L393 0L393 56.7935C393 158.618 306.273 241.164 196.5 241.164Z" />
      <path d="M116.257 1.21467L169.627 1.21468L169.345 163.308C175.091 192.212 216.969 192.212 222.715 163.308L222.715 1.21466L276.086 1.21466L276.086 167.495L275.804 169.418C262.338 261.336 129.723 261.336 116.257 169.418L115.975 167.495L116.257 1.21467Z" />
      <path d="M275.937 324.766L222.566 324.766L222.566 239.147L169.196 239.147L169.196 324.766L115.825 324.766L115.825 185.786L275.937 185.786L275.937 324.766Z" />
    </svg>
  );
}

/* Apple / Google glyphs for auth buttons */
function AppleGlyph({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7 1.4 0 1.8.7 3 .7 1.3 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.8zM14.2 5.9c.6-.8 1-1.9.9-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.7-1.3z" />
    </svg>
  );
}
function GoogleGlyph({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.6z"/>
      <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.4-2.6c-.9.6-2.1 1-3.2 1a5.6 5.6 0 0 1-5.3-3.9H3.2v2.6A10 10 0 0 0 12 22z"/>
      <path fill="#FBBC05" d="M6.7 14.1a6 6 0 0 1 0-3.8V7.7H3.2a10 10 0 0 0 0 9z"/>
      <path fill="#EA4335" d="M12 6.4c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.2 7.7l3.5 2.6A5.6 5.6 0 0 1 12 6.4z"/>
    </svg>
  );
}
function WalletConnectGlyph({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.1 9.2c3.3-3.2 8.5-3.2 11.8 0l.4.4c.2.2.2.4 0 .6l-1.3 1.3c-.1.1-.2.1-.3 0l-.5-.5c-2.3-2.2-6-2.2-8.3 0l-.6.5c-.1.1-.2.1-.3 0L5.7 10.2c-.2-.2-.2-.4 0-.6zM20.3 12l1.2 1.1c.2.2.2.4 0 .6l-5.3 5.2c-.2.2-.5.2-.6 0l-3.8-3.7c0-.1-.1-.1-.2 0l-3.7 3.7c-.2.2-.5.2-.6 0L1.9 13.7c-.2-.2-.2-.4 0-.6L3.1 12c.2-.2.5-.2.6 0l3.8 3.7c0 .1.1.1.2 0L11.4 12c.2-.2.5-.2.6 0l3.8 3.7c0 .1.1.1.2 0L19.7 12c.2-.2.5-.2.6 0z"/>
    </svg>
  );
}

/* ---- Status bar ---- */
function StatusBar({ dark }) {
  const c = dark ? "#fff" : "#000";
  return (
    <div className="statusbar" style={{ color: c }}>
      <span className="tabnum">9:41</span>
      <div className="statusbar__right">
        <svg width="18" height="12" viewBox="0 0 18 12" fill={c}><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="4" width="3" height="8" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill={c}><path d="M8.5 2.3C10.8 2.3 12.9 3.2 14.4 4.6L15.8 3.1C13.9 1.3 11.3 0.2 8.5 0.2S3.1 1.3 1.2 3.1L2.6 4.6C4.1 3.2 6.2 2.3 8.5 2.3Z" opacity="0.9"/><path d="M8.5 6.1C9.7 6.1 10.8 6.6 11.6 7.3L8.5 10.5L5.4 7.3C6.2 6.6 7.3 6.1 8.5 6.1Z"/></svg>
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none"><rect x="0.5" y="0.5" width="21" height="12" rx="3.5" stroke={c} opacity="0.4"/><rect x="2" y="2" width="18" height="9" rx="2" fill={c}/><rect x="23" y="4" width="2" height="5" rx="1" fill={c} opacity="0.5"/></svg>
      </div>
    </div>
  );
}

/* ---- App bar ---- */
function AppBar({ title, back = true, right, dark }) {
  return (
    <div className="appbar">
      {back ? <div className="iconbtn"><Icon name="chevronLeft" size={20} /></div> : <div style={{ width: 38 }} />}
      <div className="appbar__title">{title}</div>
      {right || <div style={{ width: 38 }} />}
    </div>
  );
}

/* ---- List row ---- */
function Row({ icon, title, sub, meta, metaSub, chevron, trailing }) {
  return (
    <div className="row">
      {icon && <div className="row__icon"><Icon name={icon} size={20} /></div>}
      <div className="row__main">
        <div className="row__title">{title}</div>
        {sub && <div className="row__sub">{sub}</div>}
      </div>
      {(meta || metaSub) && <div className="row__meta">{meta}{metaSub && <div className="row__sub">{metaSub}</div>}</div>}
      {trailing}
      {chevron && <span className="row__chev"><Icon name="chevronRight" size={18} /></span>}
    </div>
  );
}

/* ---- Tab bar ---- */
function TabBar({ tabs, active, dark }) {
  return (
    <div className="tabbar">
      {tabs.map((t) => (
        <div key={t.k} className={"tab" + (t.k === active ? " is-on" : "")}>
          <Icon name={t.icon} size={23} sw={t.k === active ? 2.4 : 2} />
          <span className="tab__lbl">{t.lbl}</span>
        </div>
      ))}
    </div>
  );
}

/* ---- Home indicator ---- */
function HomeBar({ dark }) {
  return <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", width: 134, height: 5, borderRadius: 3, background: dark ? "#fff" : "#000", opacity: 0.9, zIndex: 50 }} />;
}

/* ---- Phone frame wrapper ---- */
function Phone({ children, dark = false }) {
  return (
    <div className={"device" + (dark ? " is-dark" : "")}>
      <div className="device__island" />
      <div className="device__screen col-screen">
        {children}
        <HomeBar dark={dark} />
      </div>
    </div>
  );
}

/* ---- The Colossus card face ---- */
function CardFace({ white = false, number = "6690 7500 0000 0000", name = "A. CARDHOLDER", exp = "09/29" }) {
  return (
    <div className={"cardface" + (white ? " cardface--white" : "")}>
      <div className="cardface__tex" />
      <div className="cardface__top">
        <Mark size={30} color={white ? "#000" : "#fff"} />
        <div className="cardface__chip" />
      </div>
      <div className="cardface__num tabnum">{number}</div>
      <div className="cardface__row">
        <div>
          <div className="cardface__label">Cardholder</div>
          <div className="cardface__val">{name}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="cardface__label">Exp</div>
          <div className="cardface__val tabnum">{exp}</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  Icon, Mark, AppleGlyph, GoogleGlyph, WalletConnectGlyph,
  StatusBar, AppBar, Row, TabBar, HomeBar, Phone, CardFace,
});
