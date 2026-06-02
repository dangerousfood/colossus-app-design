/* ===== Colossus — merchant app ===== */

const MR_TABS = [
  { k: "home", icon: "home", lbl: "Home" },
  { k: "terminals", icon: "terminal", lbl: "Terminals" },
  { k: "metrics", icon: "barChart", lbl: "Metrics" },
  { k: "activity", icon: "receipt", lbl: "Activity" },
];

function MerchantHome() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <div className="appbar">
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#fff" }}><Mark size={22} color="#fff" /><span style={{ fontWeight: 700, fontSize: 17 }}>Merchant</span></div>
          <div className="iconbtn"><Icon name="bell" size={20} /></div>
        </div>
        <div className="scr__body" style={{ color: "#fff" }}>
          <div style={{ paddingTop: 10 }}>
            <div className="balance__label" style={{ color: "#7a7a7a" }}>Settled balance</div>
            <div className="balance__amt tabnum">$1,200<span className="cents">.00</span></div>
            <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center", color: "#9a9a9a", fontSize: 12.5 }}><Icon name="clock" size={14} /> Next payout Mon · $1,200.00</div>
          </div>
          <div className="qa qa--4" style={{ marginTop: 22 }}>
            {[["arrowUpRight","Transfer"],["download","Payout"],["terminal","Terminals"],["barChart","Metrics"]].map(([i,l]) => (
              <div key={l} className="qa__item" style={{ background: "#141414" }}><div className="qa__ic"><Icon name={i} size={22} style={{ color: "#fff" }} /></div><div className="qa__lbl">{l}</div></div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 24 }}>
            <span className="eyebrow" style={{ color: "#7a7a7a" }}>Today's sales</span><span style={{ fontSize: 13, color: "#9a9a9a", fontWeight: 600 }}>See all</span>
          </div>
          <div className="rows">
            <Row icon="receipt" title="Sale · Front counter" sub="2:14 PM · Terminal 1" meta="+$48.20" />
            <Row icon="receipt" title="Sale · Front counter" sub="1:52 PM · Terminal 1" meta="+$6.75" />
            <Row icon="refresh" title="Refund · Patio" sub="12:30 PM · Terminal 2" meta="−$12.00" />
          </div>
        </div>
        <TabBar tabs={MR_TABS} active="home" />
      </div>
    </Phone>
  );
}

function TerminalsList() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Terminals" back={false} right={<div className="iconbtn" style={{ background: "#000", color: "#fff" }}><Icon name="plus" size={20} /></div>} />
        <div className="scr__body">
          <div className="rows" style={{ marginTop: 4 }}>
            <Row icon="terminal" title="Front counter" sub="Terminal 1 · ID 123467" meta="$842.20" metaSub="today" chevron />
            <Row icon="terminal" title="Patio" sub="Terminal 2 · ID 998120" meta="$358.80" metaSub="today" chevron />
          </div>
          <div style={{ marginTop: 18 }}>
            <div className="callout" style={{ background: "var(--ink-04)", color: "#000", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: "#000", color: "#fff", display: "grid", placeItems: "center" }}><Icon name="scan" size={22} /></div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 15 }}>Add a terminal</div><div className="sub" style={{ fontSize: 13 }}>Scan its QR to claim it</div></div>
              <Icon name="chevronRight" size={20} style={{ color: "var(--ink-30)" }} />
            </div>
          </div>
        </div>
        <TabBar tabs={MR_TABS} active="terminals" />
      </div>
    </Phone>
  );
}

function TerminalDetail() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Front counter" right={<div className="iconbtn"><Icon name="settings" size={20} /></div>} />
        <div className="scr__body">
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <div style={{ flex: 1 }} className="metric" ><div className="metric__n tabnum">$842</div><div className="metric__l">Today</div></div>
            <div style={{ flex: 1 }} className="metric"><div className="metric__n tabnum">37</div><div className="metric__l">Transactions</div></div>
          </div>
          <div className="rows" style={{ marginTop: 8 }}>
            <Row icon="terminal" title="Terminal ID" meta="123467" />
            <Row icon="coins" title="Minimum transaction" meta="$5.00" />
            <Row icon="shield" title="Status" meta="Active" />
            <Row icon="barChart" title="Metrics" sub="Volume, trends, averages" chevron />
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--outline" style={{ color: "#000" }}><Icon name="trash" size={20} /> Remove terminal</button></div>
      </div>
    </Phone>
  );
}

function ScanQRSetup() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <div className="appbar"><div className="iconbtn"><Icon name="chevronLeft" size={20} /></div><div className="appbar__title" style={{ color: "#fff" }}>Add terminal</div><div style={{ width: 38, fontSize: 14, color: "#9a9a9a", fontWeight: 600, textAlign: "right" }}>Help</div></div>
        <div className="scr__body" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div className="scanframe" style={{ position: "relative", display: "grid", placeItems: "center" }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <div className="c" style={{ top: 0, left: 0, borderRight: "none", borderBottom: "none", borderRadius: "10px 0 0 0" }} />
              <div className="c" style={{ top: 0, right: 0, borderLeft: "none", borderBottom: "none", borderRadius: "0 10px 0 0" }} />
              <div className="c" style={{ bottom: 0, left: 0, borderRight: "none", borderTop: "none", borderRadius: "0 0 0 10px" }} />
              <div className="c" style={{ bottom: 0, right: 0, borderLeft: "none", borderTop: "none", borderRadius: "0 0 10px 0" }} />
            </div>
            <div className="qrbox" style={{ width: 150, height: 150, opacity: 0.85 }} />
          </div>
          <div style={{ textAlign: "center", marginTop: 28, color: "#fff" }}>
            <div style={{ fontFamily: "var(--display)", fontSize: 24 }}>Scan the terminal QR</div>
            <div className="sub" style={{ marginTop: 8, padding: "0 26px" }}>Find the QR on the terminal screen or its base.</div>
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--outline" style={{ color: "#fff", boxShadow: "inset 0 0 0 1.5px #fff" }}><Icon name="receipt" size={20} /> Setup instructions</button></div>
      </div>
    </Phone>
  );
}

function ScanInstructions() {
  const steps = [["Power on the terminal","Hold the side button for 3 seconds until the Colossus mark appears."],["Open Setup mode","Tap Settings → Pairing → Show QR code on the terminal."],["Scan the code","Point your phone at the QR to claim the terminal to your account."],["Name it","Give the terminal a nickname so it's easy to find later."]];
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Setup instructions" />
        <div className="scr__body">
          <div style={{ marginTop: 4 }}>
            <div className="eyebrow">Pairing a terminal</div>
            <div className="h-display" style={{ marginTop: 8, fontSize: 30 }}>Four steps</div>
          </div>
          <div style={{ marginTop: 20 }}>
            {steps.map(([t,s],i) => (
              <div key={i} style={{ display: "flex", gap: 16, padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
                <div style={{ fontFamily: "var(--display)", fontSize: 28, width: 30, color: "var(--ink-30)" }}>{i+1}</div>
                <div><div className="row__title">{t}</div><div className="row__sub" style={{ marginTop: 3, lineHeight: 1.45 }}>{s}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--primary"><Icon name="scan" size={20} /> Start scanning</button></div>
      </div>
    </Phone>
  );
}

function Payout() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Payout" />
        <div className="scr__body" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ textAlign: "center", marginTop: 18 }}>
            <div className="eyebrow">Available to pay out</div>
            <div className="amount-hero" style={{ marginTop: 10 }}>$1,200</div>
          </div>
          <div className="rows" style={{ marginTop: 24 }}>
            <Row icon="bank" title="Chase ••4821" sub="Default · ACH" trailing={<span style={{ width: 22, height: 22, borderRadius: "50%", background: "#000", color: "#fff", display: "grid", placeItems: "center" }}><Icon name="check" size={13} sw={3} /></span>} />
            <Row icon="wallet" title="0x7a…2f10" sub="USDC · instant" trailing={<span style={{ width: 22, height: 22, borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px var(--ink-30)" }} />} />
          </div>
          <div className="callout" style={{ marginTop: "auto", background: "var(--ink-04)", color: "var(--ink-60)", fontSize: 13, display: "flex", gap: 10 }}>
            <Icon name="clock" size={18} style={{ flex: "0 0 auto", color: "#000" }} /> ACH arrives in 1–2 business days. USDC settles instantly.
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--primary"><Icon name="download" size={20} /> Pay out $1,200.00</button></div>
      </div>
    </Phone>
  );
}

function Metrics() {
  const bars = [40, 62, 48, 80, 56, 92, 70];
  const days = ["M","T","W","T","F","S","S"];
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Metrics" back={false} right={<div className="iconbtn"><Icon name="sliders" size={20} /></div>} />
        <div className="scr__body">
          <div className="chips" style={{ marginBottom: 16 }}><span className="chip">Day</span><span className="chip is-on">Week</span><span className="chip">Month</span></div>
          <div className="eyebrow">Volume this week</div>
          <div className="balance__amt tabnum" style={{ fontSize: 44 }}>$4,318<span className="cents">.40</span></div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 150, marginTop: 18, padding: "0 2px" }}>
            {bars.map((h,i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ width: "100%", height: h + "%", background: i === 5 ? "#000" : "var(--ink-15)", borderRadius: 6 }} />
                <span style={{ fontSize: 11, color: "var(--ink-45)", fontWeight: 600 }}>{days[i]}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <div className="metric" style={{ flex: 1, borderBottom: "none" }}><div className="metric__n tabnum">187</div><div className="metric__l">Transactions</div></div>
            <div className="metric" style={{ flex: 1, borderBottom: "none" }}><div className="metric__n tabnum">$23.10</div><div className="metric__l">Avg. ticket</div></div>
          </div>
        </div>
        <TabBar tabs={MR_TABS} active="metrics" />
      </div>
    </Phone>
  );
}

Object.assign(window, { MR_TABS, MerchantHome, TerminalsList, TerminalDetail, ScanQRSetup, ScanInstructions, Payout, Metrics });
