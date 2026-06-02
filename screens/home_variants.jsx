/* ===== Colossus — home/balance screen variations ===== */

/* Variant B — balance-led, editorial, minimal chrome */
function HomeVarBigNumber() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <div className="appbar">
          <Mark size={24} />
          <div style={{ display: "flex", gap: 8 }}><div className="iconbtn"><Icon name="bell" size={20} /></div><div className="iconbtn"><Icon name="user" size={20} /></div></div>
        </div>
        <div className="scr__body">
          <div style={{ paddingTop: 22 }}>
            <div className="eyebrow">Available balance</div>
            <div className="display" style={{ fontSize: 72, marginTop: 8, letterSpacing: "-0.03em" }}>$1,200</div>
            <div className="sub" style={{ marginTop: 6 }}>+$70.00 this week</div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 26 }}>
            <button className="btn btn--primary" style={{ flex: 1 }}><Icon name="arrowUpRight" size={19} /> Transfer</button>
            <button className="btn btn--secondary" style={{ flex: 1 }}><Icon name="plus" size={19} /> Add</button>
          </div>
          <div className="seam" style={{ margin: "26px 0 6px" }} />
          <span className="eyebrow">Recent</span>
          <div className="rows">
            <Row icon="bank" title="Whole Foods Market" sub="Today" meta="−$48.20" />
            <Row icon="coins" title="Added funds" sub="Yesterday" meta="+$100.00" />
            <Row icon="arrowUpRight" title="Sent · Jordan P." sub="Mon" meta="−$30.00" />
            <Row icon="receipt" title="Uber" sub="Mon" meta="−$18.40" />
          </div>
        </div>
        <TabBar tabs={CH_TABS} active="home" />
      </div>
    </Phone>
  );
}

/* Variant C — halftone hero header, card peeking */
function HomeVarHalftone() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <div style={{ position: "relative", flex: "0 0 auto" }}>
          <div className="art-band" style={{ height: 226 }}>
            <img src="assets/halftone.png" alt="" style={{ opacity: 0.9 }} />
          </div>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85) 100%)" }} />
          <div style={{ position: "absolute", top: 10, left: 22, right: 22, display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" }}>
            <Mark size={22} color="#fff" /><div className="iconbtn" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }}><Icon name="bell" size={20} /></div>
          </div>
          <div style={{ position: "absolute", bottom: 18, left: 22, color: "#fff" }}>
            <div className="eyebrow" style={{ color: "rgba(255,255,255,0.6)" }}>Available balance</div>
            <div className="display" style={{ fontSize: 50, marginTop: 4 }}>$1,200.00</div>
          </div>
        </div>
        <div className="scr__body" style={{ color: "#fff", marginTop: 6 }}>
          <div className="qa qa--4" style={{ marginTop: 8 }}>
            {[["arrowUpRight","Transfer"],["plus","Add"],["creditCard","Card"],["receipt","Activity"]].map(([i,l]) => (
              <div key={l} className="qa__item" style={{ background: "#141414" }}><div className="qa__ic"><Icon name={i} size={22} style={{ color: "#fff" }} /></div><div className="qa__lbl">{l}</div></div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 22 }}>
            <span className="eyebrow" style={{ color: "#7a7a7a" }}>Recent</span><span style={{ fontSize: 13, color: "#9a9a9a", fontWeight: 600 }}>See all</span>
          </div>
          <div className="rows">
            <Row icon="bank" title="Whole Foods Market" sub="Today · 2:14 PM" meta="−$48.20" />
            <Row icon="coins" title="Added funds" sub="Yesterday" meta="+$100.00" />
          </div>
        </div>
        <TabBar tabs={CH_TABS} active="home" />
      </div>
    </Phone>
  );
}

Object.assign(window, { HomeVarBigNumber, HomeVarHalftone });
