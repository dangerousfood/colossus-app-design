/* ===== Colossus — cardholder app ===== */

const CH_TABS = [
  { k: "home", icon: "home", lbl: "Home" },
  { k: "card", icon: "creditCard", lbl: "Card" },
  { k: "activity", icon: "receipt", lbl: "Activity" },
  { k: "profile", icon: "user", lbl: "Profile" },
];

function Money({ whole, cents }) {
  return <div className="balance__amt tabnum">${whole}<span className="cents">.{cents}</span></div>;
}

function CardholderHome() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <div className="appbar">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Mark size={22} /><span style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.01em" }}>Colossus</span></div>
          <div className="iconbtn"><Icon name="bell" size={20} /></div>
        </div>
        <div className="scr__body">
          <div style={{ paddingTop: 10 }}>
            <div className="balance__label">Available balance</div>
            <Money whole="1,200" cents="00" />
          </div>
          <div className="qa qa--4" style={{ marginTop: 22 }}>
            {[["arrowUpRight","Transfer"],["plus","Add"],["creditCard","Card"],["receipt","Activity"]].map(([i,l]) => (
              <div key={l} className="qa__item"><div className="qa__ic"><Icon name={i} size={22} /></div><div className="qa__lbl">{l}</div></div>
            ))}
          </div>
          <div style={{ marginTop: 22 }}><CardFace /></div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 24 }}>
            <span className="eyebrow">Recent</span><span style={{ fontSize: 13, color: "var(--ink-45)", fontWeight: 600 }}>See all</span>
          </div>
          <div className="rows">
            <Row icon="bank" title="Whole Foods Market" sub="Today · 2:14 PM" meta="−$48.20" />
            <Row icon="coins" title="Added funds" sub="Yesterday" meta="+$100.00" />
            <Row icon="arrowUpRight" title="Sent · Jordan P." sub="Mon" meta="−$30.00" />
          </div>
        </div>
        <TabBar tabs={CH_TABS} active="home" />
      </div>
    </Phone>
  );
}

function CardOps() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Card" right={<div className="iconbtn"><Icon name="eye" size={20} /></div>} />
        <div className="scr__body">
          <div style={{ marginTop: 4 }}><CardFace /></div>
          <div className="rows" style={{ marginTop: 14 }}>
            <Row icon="snowflake" title="Freeze card" sub="Instantly block all spending" trailing={<div className="toggle" />} />
            <Row icon="plus" title="Add card" sub="Virtual or physical" chevron />
            <Row icon="key" title="Change PIN" chevron />
            <Row icon="sliders" title="Card limits" sub="Daily · per-transaction" chevron />
            <Row icon="ban" title="Revoke card" sub="Permanently disable" chevron />
          </div>
        </div>
        <TabBar tabs={CH_TABS} active="card" />
      </div>
    </Phone>
  );
}

function TapToEnroll() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <div className="appbar"><div className="iconbtn"><Icon name="chevronLeft" size={20} /></div><div className="appbar__title" style={{ color: "#fff" }}>Add card</div><div style={{ width: 38 }} /></div>
        <div className="scr__body" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", textAlign: "center" }}>
          <div style={{ position: "relative", width: 190, height: 190, display: "grid", placeItems: "center", marginBottom: 30 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1.5px solid #2a2a2a" }} />
            <div style={{ position: "absolute", inset: 28, borderRadius: "50%", border: "1.5px solid #1c1c1c" }} />
            <Icon name="nfc" size={68} style={{ color: "#fff" }} />
          </div>
          <div style={{ fontFamily: "var(--display)", fontSize: 30, lineHeight: 1.0 }}>Tap card to enroll</div>
          <div className="sub" style={{ marginTop: 12, padding: "0 20px" }}>Hold your Colossus card to the top of your iPhone to link it to your account.</div>
        </div>
        <div className="scr__footer"><button className="btn btn--outline">Enter card number manually</button></div>
      </div>
    </Phone>
  );
}

function ChangePIN() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Change PIN" />
        <div className="scr__body" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <div style={{ fontWeight: 600, fontSize: 17 }}>Enter a new PIN</div>
            <div className="sub" style={{ marginTop: 6 }}>4 digits · used at terminals & ATMs</div>
          </div>
          <div className="pindots" style={{ margin: "30px 0 8px" }}>
            <div className="pindot is-on" /><div className="pindot is-on" /><div className="pindot" /><div className="pindot" />
          </div>
          <div style={{ flex: "1 1 auto" }} />
          <div className="keypad">{["1","2","3","4","5","6","7","8","9","","0","⌫"].map((k,i) => <div key={i} className="keypad__k">{k === "⌫" ? <Icon name="chevronLeft" size={22} /> : k}</div>)}</div>
        </div>
        <div className="scr__footer" />
      </div>
    </Phone>
  );
}

function CardLimits() {
  const Limit = ({ label, val, note }) => (
    <div className="metric" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div><div className="row__title">{label}</div>{note && <div className="row__sub">{note}</div>}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span className="tabnum" style={{ fontFamily: "var(--display)", fontSize: 26 }}>{val}</span><Icon name="chevronRight" size={18} style={{ color: "var(--ink-30)" }} /></div>
    </div>
  );
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Card limits" />
        <div className="scr__body">
          <div style={{ marginTop: 6 }}>
            <Limit label="Daily limit" note="Resets at midnight" val="$2,500" />
            <Limit label="Per-transaction limit" val="$1,000" />
            <Limit label="Minimum PIN amount" note="PIN required above this" val="$50" />
          </div>
          <div className="callout" style={{ marginTop: 22, display: "flex", gap: 12, alignItems: "flex-start" }}>
            <Icon name="shield" size={20} style={{ flex: "0 0 auto", marginTop: 1 }} />
            <div style={{ fontSize: 13, lineHeight: 1.5 }}>Transactions above your limits are declined on-chain before settlement — no overdraft, ever.</div>
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--primary">Save changes</button></div>
      </div>
    </Phone>
  );
}

function Transactions() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Activity" back={false} right={<div className="iconbtn"><Icon name="sliders" size={20} /></div>} />
        <div className="scr__body">
          <div className="chips" style={{ marginTop: 2, marginBottom: 6 }}><span className="chip is-on">All</span><span className="chip">Card</span><span className="chip">Transfers</span></div>
          <div style={{ marginTop: 6 }}><span className="eyebrow">Today</span></div>
          <div className="rows">
            <Row icon="bank" title="Whole Foods Market" sub="2:14 PM · Card" meta="−$48.20" metaSub="USDC" />
            <Row icon="receipt" title="Blue Bottle Coffee" sub="9:02 AM · Card" meta="−$6.75" metaSub="USDC" />
          </div>
          <div style={{ marginTop: 14 }}><span className="eyebrow">Yesterday</span></div>
          <div className="rows">
            <Row icon="coins" title="Added funds" sub="Plaid · Chase" meta="+$100.00" />
            <Row icon="arrowUpRight" title="Sent · Jordan P." sub="6:30 PM" meta="−$30.00" />
            <Row icon="receipt" title="Uber" sub="11:48 AM · Card" meta="−$18.40" metaSub="USDC" />
          </div>
        </div>
        <TabBar tabs={CH_TABS} active="activity" />
      </div>
    </Phone>
  );
}

function TransactionDetail({ merchant = false }) {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Transaction" />
        <div className="scr__body">
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "var(--ink-04)", display: "grid", placeItems: "center", margin: "0 auto" }}><Icon name="bank" size={26} /></div>
            <div className="amount-hero" style={{ fontSize: 48, marginTop: 14 }}>−$48.20</div>
            <div className="sub" style={{ marginTop: 4 }}>Whole Foods Market · Approved</div>
          </div>
          <div style={{ marginTop: 22 }}>
            <div className="metric" style={{ display: "flex", justifyContent: "space-between", padding: "14px 0" }}><span className="sub" style={{ color: "var(--ink-45)" }}>Merchant</span><span className="row__title">Whole Foods #2284</span></div>
            <div className="metric" style={{ display: "flex", justifyContent: "space-between", padding: "14px 0" }}><span className="sub" style={{ color: "var(--ink-45)" }}>Amount</span><span className="row__title tabnum">48.20 USDC</span></div>
            <div className="metric" style={{ display: "flex", justifyContent: "space-between", padding: "14px 0" }}><span className="sub" style={{ color: "var(--ink-45)" }}>Currency</span><span className="row__title">USD · USDC</span></div>
            <div className="metric" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0" }}><span className="sub" style={{ color: "var(--ink-45)" }}>Transaction ID</span><span style={{ display: "flex", alignItems: "center", gap: 8 }}><span className="tabnum" style={{ fontSize: 13 }}>0xC0…7af2</span><Icon name="copy" size={16} style={{ color: "var(--ink-45)" }} /></span></div>
          </div>
        </div>
        <div className="scr__footer">
          {merchant ? <button className="btn btn--primary"><Icon name="refresh" size={20} /> Issue refund</button>
            : <button className="btn btn--outline"><Icon name="receipt" size={20} /> View on explorer</button>}
        </div>
      </div>
    </Phone>
  );
}

function Transfer() {
  const keys = ["1","2","3","4","5","6","7","8","9",".","0","⌫"];
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Transfer" />
        <div className="scr__body" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ flex: "1 1 auto", display: "grid", placeItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div className="eyebrow">Sending to Jordan P.</div>
              <div className="amount-hero" style={{ marginTop: 12 }}>$30</div>
              <div className="sub" style={{ marginTop: 10 }}>Balance $1,200.00 · Instant · No fee</div>
            </div>
          </div>
          <div className="keypad">{keys.map((k) => <div key={k} className="keypad__k">{k === "⌫" ? <Icon name="chevronLeft" size={22} /> : k}</div>)}</div>
        </div>
        <div className="scr__footer"><button className="btn btn--primary"><Icon name="send" size={20} /> Send $30</button></div>
      </div>
    </Phone>
  );
}

Object.assign(window, { CH_TABS, CardholderHome, CardOps, TapToEnroll, ChangePIN, CardLimits, Transactions, TransactionDetail, Transfer, Money });
