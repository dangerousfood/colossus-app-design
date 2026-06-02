/* ===== Colossus — auth & login screens ===== */

function SplashLogin() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <div style={{ padding: "8px 26px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Mark size={26} color="#fff" />
          <span className="mono-tag" style={{ color: "#7a7a7a" }}>2025</span>
        </div>
        <div style={{ padding: "26px 26px 0" }}>
          <div className="display" style={{ fontSize: 46, color: "#fff" }}>
            STABLECOIN<br />CREDIT CARD<br />NETWORK
          </div>
        </div>
        <div className="art-band" style={{ flex: "1 1 auto", margin: "22px 0 0", borderTop: "1px solid #1c1c1c" }}>
          <img src="assets/halftone.png" alt="" />
        </div>
        <div style={{ padding: "20px 26px 30px", background: "#000" }}>
          <div className="btn-stack">
            <button className="btn btn--primary"><AppleGlyph /> Continue with Apple</button>
            <button className="btn btn--secondary"><GoogleGlyph /> Continue with Google</button>
            <button className="btn btn--outline"><WalletConnectGlyph /> Sign in with Ethereum</button>
          </div>
        </div>
      </div>
    </Phone>
  );
}

function AppleAuth() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr" style={{ justifyContent: "flex-end" }}>
        <div style={{ flex: "1 1 auto", display: "grid", placeItems: "center" }}>
          <Mark size={44} color="#fff" />
        </div>
        <div style={{ background: "#1c1c1e", borderRadius: "24px 24px 0 0", padding: "22px 22px 36px", color: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, borderBottom: "1px solid #2c2c2e" }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: "#000", display: "grid", placeItems: "center" }}><Mark size={20} color="#fff" /></div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Colossus</div>
              <div style={{ fontSize: 12, color: "#8e8e93" }}>Sign in with Apple</div>
            </div>
          </div>
          <div style={{ padding: "18px 4px", fontSize: 14, color: "#c7c7cc" }}>
            <Row icon="user" title="Apple Account" sub="cardholder@icloud.com" />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 8 }}>
              <span style={{ fontSize: 14 }}>Hide My Email</span>
              <div className="toggle is-on" />
            </div>
          </div>
          <button className="btn btn--primary" style={{ background: "#fff", color: "#000" }}>
            <Icon name="fingerprint" size={20} /> Confirm with Face ID
          </button>
        </div>
      </div>
    </Phone>
  );
}

function GoogleAuth() {
  return (
    <Phone>
      <StatusBar />
      <div className="scr">
        <div style={{ padding: "28px 26px 0" }}>
          <GoogleGlyph size={30} />
          <div className="h-step" style={{ marginTop: 18, fontFamily: "var(--ui)", fontWeight: 600, fontSize: 22 }}>Choose an account</div>
          <div className="sub" style={{ marginTop: 6 }}>to continue to <b style={{ color: "#000" }}>Colossus</b></div>
        </div>
        <div className="scr__body" style={{ marginTop: 18 }}>
          <div className="rows">
            <Row icon="user" title="Alex Cardholder" sub="alex.c@gmail.com" />
            <Row icon="user" title="Alex Work" sub="alex@colossus.credit" />
            <div className="row">
              <div className="row__icon"><Icon name="plus" size={20} /></div>
              <div className="row__main"><div className="row__title">Use another account</div></div>
            </div>
          </div>
        </div>
        <div className="scr__footer">
          <div className="sub" style={{ fontSize: 11.5, lineHeight: 1.4 }}>To continue, Google will share your name, email address, and profile picture with Colossus.</div>
        </div>
      </div>
    </Phone>
  );
}

function WalletConnectAuth() {
  return (
    <Phone dark>
      <StatusBar dark />
      <div className="scr">
        <div className="appbar"><div style={{ width: 38 }} /><div className="appbar__title" style={{ color: "#fff" }}>Connect Wallet</div><div className="iconbtn"><Icon name="x" size={18} /></div></div>
        <div className="scr__body" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}>
          <div style={{ background: "#fff", padding: 16, borderRadius: 18 }}>
            <div className="qrbox" style={{ width: 176, height: 176 }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 700, fontSize: 17, color: "#fff" }}>Scan with your wallet</div>
            <div className="sub" style={{ marginTop: 6 }}>WalletConnect · Sign-In with Ethereum</div>
          </div>
        </div>
        <div className="scr__footer">
          <div className="rows" style={{ background: "#141414", borderRadius: 18, padding: "0 16px" }}>
            <Row icon="wallet" title="MetaMask" chevron />
            <Row icon="wallet" title="Rainbow" chevron />
            <Row icon="wallet" title="Coinbase Wallet" chevron />
          </div>
        </div>
      </div>
    </Phone>
  );
}

Object.assign(window, { SplashLogin, AppleAuth, GoogleAuth, WalletConnectAuth });
