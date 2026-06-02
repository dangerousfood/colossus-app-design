/* ===== Colossus — cardholder onboarding ===== */

function OnbHeader({ step, total, title, sub }) {
  return (
    <div className="appbar" style={{ flexDirection: "column", alignItems: "stretch", paddingBottom: 0 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="iconbtn"><Icon name="chevronLeft" size={20} /></div>
        <span className="eyebrow">{step} / {total}</span>
        <div style={{ width: 38, fontSize: 14, color: "var(--ink-45)", fontWeight: 600, textAlign: "right" }}>Skip</div>
      </div>
    </div>
  );
}

function AddFunds() {
  const keys = ["1","2","3","4","5","6","7","8","9",".","0","⌫"];
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <OnbHeader step={1} total={4} />
        <div className="scr__body" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ marginTop: 8 }}>
            <div className="eyebrow">Fund your account</div>
            <div className="h-display" style={{ marginTop: 8 }}>Add funds<br />to get started</div>
          </div>
          <div style={{ flex: "1 1 auto", display: "grid", placeItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div className="amount-hero">$100</div>
              <div className="chips" style={{ justifyContent: "center", marginTop: 18 }}>
                <span className="chip">$50</span><span className="chip is-on">$100</span><span className="chip">$250</span>
              </div>
            </div>
          </div>
          <div className="keypad">{keys.map((k) => <div key={k} className="keypad__k">{k === "⌫" ? <Icon name="chevronLeft" size={22} /> : k}</div>)}</div>
        </div>
        <div className="scr__footer"><button className="btn btn--primary">Continue</button></div>
      </div>
    </Phone>
  );
}

function FundingSource() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <OnbHeader step={2} total={4} />
        <div className="scr__body">
          <div style={{ marginTop: 8 }}>
            <div className="eyebrow">Add $100</div>
            <div className="h-display" style={{ marginTop: 8 }}>Where from?</div>
            <div className="sub" style={{ marginTop: 10 }}>Choose a funding source. You can change this anytime.</div>
          </div>
          <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="callout" style={{ background: "var(--ink-04)", color: "#000" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: "#000", color: "#fff", display: "grid", placeItems: "center" }}><Icon name="bank" size={22} /></div>
                <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 16 }}>Bank account</div><div className="sub" style={{ fontSize: 13 }}>Link instantly via Plaid</div></div>
                <Icon name="chevronRight" size={20} style={{ color: "var(--ink-30)" }} />
              </div>
            </div>
            <div className="callout" style={{ background: "var(--ink-04)", color: "#000" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: "#000", color: "#fff", display: "grid", placeItems: "center" }}><WalletConnectGlyph size={22} /></div>
                <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 16 }}>Ethereum wallet</div><div className="sub" style={{ fontSize: 13 }}>Fund with USDC</div></div>
                <Icon name="chevronRight" size={20} style={{ color: "var(--ink-30)" }} />
              </div>
            </div>
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--outline">Skip for now</button></div>
      </div>
    </Phone>
  );
}

function PlaidLink() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <div className="appbar"><div className="iconbtn"><Icon name="x" size={18} /></div><div className="appbar__title">Plaid</div><div style={{ width: 38 }} /></div>
        <div className="scr__body">
          <div style={{ display: "grid", placeItems: "center", padding: "26px 0" }}>
            <div style={{ width: 70, height: 70, borderRadius: 20, background: "#000", color: "#fff", display: "grid", placeItems: "center" }}><Icon name="shield" size={32} /></div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 20 }}>Colossus uses Plaid<br />to link your bank</div>
            <div className="sub" style={{ marginTop: 10, padding: "0 14px" }}>Your credentials are encrypted and never shared with Colossus.</div>
          </div>
          <div className="rows" style={{ marginTop: 24 }}>
            <Row icon="bank" title="Chase" sub="Personal checking" chevron />
            <Row icon="bank" title="Bank of America" chevron />
            <Row icon="bank" title="Wells Fargo" chevron />
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--primary">Continue securely</button></div>
      </div>
    </Phone>
  );
}

function OrderCard() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <OnbHeader step={3} total={4} />
        <div className="scr__body" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ marginTop: 8 }}>
            <div className="eyebrow">Your card</div>
            <div className="h-display" style={{ marginTop: 8 }}>Order a<br />physical card</div>
            <div className="sub" style={{ marginTop: 10 }}>Titanium. Tap to pay anywhere. Settles on-chain.</div>
          </div>
          <div style={{ flex: "1 1 auto", display: "grid", placeItems: "center", padding: "10px 0" }}>
            <div style={{ width: "84%", transform: "rotate(-4deg)" }}><CardFace /></div>
          </div>
        </div>
        <div className="scr__footer btn-stack">
          <button className="btn btn--primary">Order card · Free</button>
          <button className="btn btn--outline">Skip</button>
        </div>
      </div>
    </Phone>
  );
}

function ProvisionApplePay() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <OnbHeader step={4} total={4} />
        <div className="scr__body" style={{ display: "flex", flexDirection: "column", color: "#fff" }}>
          <div style={{ marginTop: 8 }}>
            <div className="eyebrow" style={{ color: "#7a7a7a" }}>Apple Pay</div>
            <div className="h-display" style={{ marginTop: 8, color: "#fff" }}>Add to<br />Apple Wallet</div>
          </div>
          <div style={{ flex: "1 1 auto", display: "grid", placeItems: "center" }}>
            <div style={{ width: "82%" }}><CardFace /></div>
          </div>
          <div style={{ background: "#141414", borderRadius: 16, padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
            <Icon name="nfc" size={22} style={{ color: "#fff" }} />
            <div className="sub" style={{ color: "#bbb", fontSize: 13 }}>Provisions instantly. Use it before your physical card arrives.</div>
          </div>
        </div>
        <div className="scr__footer btn-stack">
          <button className="btn btn--primary" style={{ background: "#fff", color: "#000" }}><AppleGlyph /> Add to Apple Wallet</button>
          <button className="btn btn--outline">Skip</button>
        </div>
      </div>
    </Phone>
  );
}

Object.assign(window, { AddFunds, FundingSource, PlaidLink, OrderCard, ProvisionApplePay, OnbHeader });
