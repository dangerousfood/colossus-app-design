/* ===== Colossus — merchant onboarding (entered via terminal QR) ===== */

function ScanTerminalQR() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <div className="appbar"><div className="iconbtn"><Icon name="chevronLeft" size={20} /></div><div className="appbar__title" style={{ color: "#fff" }}>Scan terminal</div><div className="iconbtn"><Icon name="settings" size={18} /></div></div>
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
          <div style={{ textAlign: "center", marginTop: 30, color: "#fff" }}>
            <div style={{ fontFamily: "var(--display)", fontSize: 26 }}>Point at a terminal</div>
            <div className="sub" style={{ marginTop: 8, padding: "0 24px" }}>Scan the QR code on any Colossus terminal to claim it for your business.</div>
          </div>
        </div>
        <div className="scr__footer"><div style={{ display: "flex", justifyContent: "center", gap: 6, color: "#7a7a7a", fontSize: 12, alignItems: "center" }}><Icon name="terminal" size={15} /> Merchant access</div></div>
      </div>
    </Phone>
  );
}

function MerchantStep({ step, title, eyebrow, children, footer, dark }) {
  return (
    <Phone dark={dark}>
      <StatusBar dark={dark} />
      <div className="scr">
        <div className="appbar"><div className="iconbtn"><Icon name="chevronLeft" size={20} /></div><span className="eyebrow">Merchant setup · {step} / 4</span><div style={{ width: 38 }} /></div>
        <div className="scr__body" style={{ display: "flex", flexDirection: "column", color: dark ? "#fff" : undefined }}>
          <div style={{ marginTop: 8 }}>
            <div className="eyebrow" style={{ color: dark ? "#7a7a7a" : undefined }}>{eyebrow}</div>
            <div className="h-display" style={{ marginTop: 8, color: dark ? "#fff" : undefined }}>{title}</div>
          </div>
          {children}
        </div>
        <div className="scr__footer">{footer}</div>
      </div>
    </Phone>
  );
}

function PayoutDestination() {
  return (
    <MerchantStep step={1} eyebrow="Get paid" title={<>Where should<br />payouts go?</>}
      footer={<button className="btn btn--primary">Continue</button>}>
      <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
        <div className="callout" style={{ background: "#000", color: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "#fff", color: "#000", display: "grid", placeItems: "center" }}><Icon name="bank" size={22} /></div>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 16 }}>Bank account</div><div style={{ fontSize: 13, color: "#aaa" }}>USD via ACH · 1–2 days</div></div>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", color: "#000", display: "grid", placeItems: "center" }}><Icon name="check" size={14} sw={3} /></div>
          </div>
        </div>
        <div className="callout" style={{ background: "var(--ink-04)", color: "#000" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "#000", color: "#fff", display: "grid", placeItems: "center" }}><WalletConnectGlyph size={22} /></div>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 16 }}>Ethereum wallet</div><div className="sub" style={{ fontSize: 13 }}>USDC · instant settlement</div></div>
            <div style={{ width: 22, height: 22, borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px var(--ink-30)" }} />
          </div>
        </div>
      </div>
    </MerchantStep>
  );
}

function MinTransaction() {
  return (
    <MerchantStep step={2} eyebrow="Terminal rules" title={<>Minimum<br />transaction</>}
      footer={<button className="btn btn--primary">Continue</button>}>
      <div style={{ flex: "1 1 auto", display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div className="amount-hero">$5</div>
          <div className="sub" style={{ marginTop: 14 }}>Cards below this amount are declined<br />at the terminal.</div>
          <div className="chips" style={{ justifyContent: "center", marginTop: 20 }}>
            <span className="chip">$0</span><span className="chip is-on">$5</span><span className="chip">$10</span><span className="chip">$20</span>
          </div>
        </div>
      </div>
    </MerchantStep>
  );
}

function PayoutCadence() {
  const opts = [["Daily","Every day at 9:00 AM"],["Weekly","Mondays"],["Monthly","1st of the month"],["Threshold","When balance exceeds a set amount"]];
  return (
    <MerchantStep step={3} eyebrow="Payouts" title={<>Payout<br />cadence</>}
      footer={<button className="btn btn--primary">Continue</button>}>
      <div className="rows" style={{ marginTop: 18 }}>
        {opts.map(([t,s],i) => (
          <div className="row" key={t}>
            <div className="row__main"><div className="row__title">{t}</div><div className="row__sub">{s}</div></div>
            {i === 1 ? <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#000", color: "#fff", display: "grid", placeItems: "center" }}><Icon name="check" size={14} sw={3} /></div>
              : <div style={{ width: 22, height: 22, borderRadius: "50%", boxShadow: "inset 0 0 0 1.5px var(--ink-30)" }} />}
          </div>
        ))}
      </div>
    </MerchantStep>
  );
}

function PayoutThreshold() {
  return (
    <MerchantStep step={4} eyebrow="Auto-payout" title={<>Payout<br />threshold</>}
      footer={<button className="btn btn--primary">Finish setup</button>}>
      <div style={{ flex: "1 1 auto", display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div className="amount-hero">$500</div>
          <div className="sub" style={{ marginTop: 14 }}>Funds sweep to your bank automatically<br />once your balance passes this amount.</div>
          <div className="chips" style={{ justifyContent: "center", marginTop: 20 }}>
            <span className="chip">$100</span><span className="chip">$250</span><span className="chip is-on">$500</span><span className="chip">$1k</span>
          </div>
        </div>
      </div>
    </MerchantStep>
  );
}

function AddTerminal() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <AppBar title="Add terminal" />
        <div className="scr__body" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ marginTop: 6 }}>
            <div className="eyebrow">Terminal detected</div>
            <div className="h-display" style={{ marginTop: 8 }}>Add this<br />terminal?</div>
          </div>
          <div style={{ marginTop: 26 }}>
            <div className="field">
              <div className="field__lbl">Terminal ID</div>
              <div className="field__val tabnum" style={{ display: "flex", alignItems: "center", gap: 10 }}>123467 <span style={{ display: "inline-grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", background: "#000", color: "#fff" }}><Icon name="check" size={13} sw={3} /></span></div>
            </div>
            <div className="field">
              <div className="field__lbl">Nickname</div>
              <div className="field__val field__val--placeholder">Front counter</div>
            </div>
          </div>
          <div className="callout" style={{ marginTop: 22, display: "flex", gap: 12, alignItems: "flex-start", background: "var(--ink-04)", color: "#000" }}>
            <Icon name="terminal" size={20} style={{ flex: "0 0 auto", marginTop: 1 }} />
            <div style={{ fontSize: 13, lineHeight: 1.5, color: "var(--ink-60)" }}>This terminal will accept Colossus cards and settle to your payout destination.</div>
          </div>
        </div>
        <div className="scr__footer"><button className="btn btn--primary"><Icon name="plus" size={20} /> Add terminal</button></div>
      </div>
    </Phone>
  );
}

Object.assign(window, { ScanTerminalQR, MerchantStep, PayoutDestination, MinTransaction, PayoutCadence, PayoutThreshold, AddTerminal });
