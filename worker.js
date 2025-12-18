// Cloudflare Worker for frontiervibe.com
// - Serves index.html at root
// - Redirects www to apex domain
// - Handles requests without .html extension

const HTML_CONTENT = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Frontier Vibe Technologies</title>
  <meta name="description" content="Frontier Vibe Technologies — Pioneering AI for Digital Growth and Automation." />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@200;300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root{
      --bg:#1A1A2E;
      --accent:#FF6600;
      --text:#FFFFFF;
      --muted:#B0B0B0;
      --line:rgba(176,176,176,.22);
      --line2:rgba(176,176,176,.12);
      --glass:rgba(255,255,255,.04);
      --glass2:rgba(255,255,255,.02);
      --shadow:0 16px 60px rgba(0,0,0,.35);
    }

    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{
      margin:0;
      font-family:Montserrat, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
      background:var(--bg);
      color:var(--text);
      letter-spacing:.01em;
      overflow-x:hidden;
    }

    a{color:inherit; text-decoration:none}
    button, input, textarea{font-family:inherit}

    /* Focus */
    :focus-visible{
      outline:2px solid var(--accent);
      outline-offset:3px;
      border-radius:10px;
    }

    .wrap{max-width:1180px; margin:0 auto; padding:0 24px}

    /* Header */
    header{
      position:sticky;
      top:0;
      z-index:50;
      backdrop-filter: blur(10px);
      background:linear-gradient(to bottom, rgba(26,26,46,.86), rgba(26,26,46,.60));
      border-bottom:1px solid var(--line);
    }
    .topbar{
      display:grid;
      grid-template-columns: 1fr auto 1fr;
      align-items:center;
      gap:18px;
      height:72px;
    }

    .brand{
      display:flex;
      align-items:center;
      gap:14px;
      min-width:0;
    }

    .burger{
      width:42px;
      height:42px;
      border:1px solid var(--line);
      background:transparent;
      border-radius:999px;
      display:grid;
      place-items:center;
      cursor:pointer;
      transition:transform .2s ease, border-color .2s ease;
    }
    .burger:hover{transform:translateY(-1px); border-color:rgba(176,176,176,.45)}

    .burger span{
      width:18px;
      height:1px;
      background:var(--muted);
      display:block;
      position:relative;
    }
    .burger span::before,
    .burger span::after{
      content:"";
      position:absolute;
      left:0;
      width:18px;
      height:1px;
      background:var(--muted);
    }
    .burger span::before{top:-6px}
    .burger span::after{top:6px}

    .brandname{
      display:flex;
      flex-direction:column;
      gap:2px;
      min-width:0;
    }
    .brandname strong{
      font-weight:500;
      font-size:13px;
      letter-spacing:.14em;
      text-transform:uppercase;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }
    .brandname em{
      font-style:normal;
      font-weight:300;
      font-size:12px;
      color:var(--muted);
      letter-spacing:.08em;
      white-space:nowrap;
      overflow:hidden;
      text-overflow:ellipsis;
    }

    nav{
      display:flex;
      justify-content:center;
      gap:28px;
      align-items:center;
    }
    nav a{
      font-size:13px;
      color:var(--muted);
      letter-spacing:.12em;
      text-transform:uppercase;
      position:relative;
      padding:6px 0;
      transition:color .2s ease;
    }
    nav a:hover{color:var(--text)}
    nav a::after{
      content:"";
      position:absolute;
      left:0;
      bottom:0;
      height:1px;
      width:100%;
      background:var(--accent);
      transform:scaleX(0);
      transform-origin:left;
      transition:transform .25s ease;
      opacity:.9;
    }
    nav a:hover::after{transform:scaleX(1)}

    .right{
      display:flex;
      justify-content:flex-end;
      align-items:center;
      gap:18px;
      color:var(--muted);
      font-size:13px;
      letter-spacing:.08em;
    }

    .chip{
      display:flex;
      align-items:center;
      gap:10px;
      padding:10px 14px;
      border:1px solid var(--line);
      border-radius:999px;
      background:linear-gradient(180deg, var(--glass), var(--glass2));
      color:var(--muted);
      user-select:none;
    }

    .cta{
      padding:12px 16px;
      border-radius:999px;
      border:1px solid rgba(255,102,0,.55);
      background:transparent;
      color:var(--accent);
      letter-spacing:.14em;
      text-transform:uppercase;
      font-size:12px;
      cursor:pointer;
      transition:transform .2s ease, background .2s ease;
    }
    .cta:hover{
      transform:translateY(-1px);
      background:rgba(255,102,0,.08);
    }

    /* Layout Sections */
    main{position:relative}

    .hero{
      position:relative;
      min-height: calc(100vh - 72px);
      display:flex;
      align-items:stretch;
      padding:34px 0 70px;
    }

    .heroGrid{
      position:relative;
      display:grid;
      grid-template-columns: 1.1fr 1.4fr 1fr;
      grid-template-rows: auto 1fr auto;
      gap:22px;
      width:100%;
      border-left:1px solid var(--line2);
      border-right:1px solid var(--line2);
    }

    /* Background geometry */
    .hero::before{
      content:"";
      position:absolute;
      inset:-120px -140px;
      background:
        radial-gradient(560px 420px at 20% 18%, rgba(255,102,0,.10), transparent 60%),
        radial-gradient(520px 360px at 82% 60%, rgba(255,102,0,.06), transparent 62%);
      pointer-events:none;
      opacity:.9;
    }

    .geom{
      position:absolute;
      inset:0;
      pointer-events:none;
      opacity:.55;
    }

    .geom svg{width:100%; height:100%}

    .vline{
      position:absolute;
      top:0;
      bottom:0;
      width:1px;
      background:var(--line2);
      opacity:.9;
    }
    .v1{left:33.2%}
    .v2{left:66.6%}

    .padded{padding:0 20px}

    /* Hero blocks */
    .metaBlock{
      display:flex;
      flex-direction:column;
      gap:10px;
      padding-top:26px;
    }

    .metaTitle{
      display:flex;
      align-items:center;
      gap:14px;
      color:var(--muted);
      font-size:12px;
      letter-spacing:.16em;
      text-transform:uppercase;
    }
    .dash{height:1px; width:44px; background:var(--line)}

    .profile{
      display:flex;
      align-items:center;
      gap:14px;
      margin-top:18px;
      padding:12px 14px;
      border:1px solid var(--line);
      border-radius:18px;
      background:linear-gradient(180deg, var(--glass), rgba(255,255,255,.01));
      width:max-content;
      max-width:100%;
      box-shadow:var(--shadow);
    }

    .avatar{
      width:42px;
      height:42px;
      border-radius:999px;
      border:1px solid var(--line);
      position:relative;
      overflow:hidden;
      flex:0 0 auto;
      background:rgba(255,255,255,.02);
    }

    .avatar::before{
      content:"";
      position:absolute;
      inset:-20%;
      background:
        radial-gradient(circle at 35% 35%, rgba(255,102,0,.18), transparent 55%),
        radial-gradient(circle at 70% 75%, rgba(255,255,255,.12), transparent 58%);
      transform:rotate(12deg);
    }

    .profile small{
      color:var(--muted);
      font-size:11px;
      letter-spacing:.14em;
      text-transform:uppercase;
      display:block;
      line-height:1.15;
      white-space:nowrap;
    }
    .profile span{
      display:block;
      margin-top:6px;
      font-size:12px;
      letter-spacing:.08em;
      color:var(--text);
      opacity:.95;
      white-space:nowrap;
    }

    .heroTitle{
      grid-column: 2 / 4;
      grid-row: 1 / 3;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:flex-start;
      padding:30px 14px 0;
      position:relative;
    }

    .heroTitle h1{
      margin:0;
      font-weight:300;
      font-size: clamp(64px, 7.2vw, 118px);
      line-height:.92;
      letter-spacing:-.03em;
    }

    .heroTitle .accent{color:var(--accent); font-weight:500}

    .heroTitle .subline{
      margin-top:22px;
      max-width:640px;
      color:rgba(255,255,255,.88);
      font-size:14px;
      line-height:1.7;
      font-weight:300;
    }

    .heroTitle .subline strong{font-weight:500; color:var(--text)}

    .heroRightMeta{
      grid-column: 3 / 4;
      grid-row: 1 / 2;
      display:flex;
      justify-content:flex-end;
      align-items:flex-start;
      gap:18px;
      padding:24px 10px 0 0;
    }

    .tiny{
      color:var(--muted);
      font-size:12px;
      letter-spacing:.16em;
      text-transform:uppercase;
      display:flex;
      align-items:center;
      gap:12px;
      white-space:nowrap;
    }

    .heroFoot{
      grid-column: 1 / 4;
      grid-row: 3 / 4;
      display:grid;
      grid-template-columns: 1.1fr 1.4fr 1fr;
      align-items:end;
      gap:22px;
      padding:18px 0 0;
      border-top:1px solid var(--line2);
    }

    .heroFoot .leftNote{
      padding:0 20px 18px;
      color:var(--muted);
      font-size:12px;
      letter-spacing:.16em;
      text-transform:uppercase;
      display:flex;
      align-items:center;
      gap:14px;
      justify-content:flex-start;
    }

    .heroFoot .midStats{
      padding:0 14px 18px;
      display:flex;
      align-items:flex-end;
      justify-content:flex-start;
      gap:24px;
    }

    .stackNum{
      display:flex;
      align-items:baseline;
      gap:10px;
    }

    .stackNum strong{
      color:var(--accent);
      font-weight:600;
      font-size:28px;
      letter-spacing:-.02em;
    }

    .stackNum span{
      color:var(--accent);
      font-size:13px;
      letter-spacing:.14em;
      text-transform:uppercase;
      line-height:1.15;
      opacity:.95;
    }

    .heroFoot .midCopy{
      max-width:420px;
      color:rgba(255,255,255,.82);
      font-weight:300;
      font-size:13px;
      line-height:1.7;
    }

    .heroFoot .rightNote{
      padding:0 20px 18px;
      display:flex;
      justify-content:flex-end;
      align-items:center;
      gap:18px;
      color:var(--muted);
      font-size:12px;
      letter-spacing:.16em;
      text-transform:uppercase;
    }

    .reel{
      grid-column: 3 / 4;
      grid-row: 2 / 3;
      display:flex;
      align-items:center;
      justify-content:flex-end;
      padding:0 20px 0 0;
      position:relative;
    }

    .reelBtn{
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02));
      border-radius:999px;
      padding:12px 14px;
      display:flex;
      align-items:center;
      gap:14px;
      cursor:pointer;
      transition:transform .25s ease, border-color .25s ease;
      box-shadow:var(--shadow);
    }
    .reelBtn:hover{transform:translateY(-2px); border-color:rgba(176,176,176,.45)}

    .reelCircle{
      width:70px;
      height:70px;
      border-radius:999px;
      border:1px solid var(--line);
      position:relative;
      overflow:hidden;
      flex:0 0 auto;
      background:rgba(255,255,255,.02);
    }

    .reelCircle::before{
      content:"";
      position:absolute;
      inset:-22%;
      background:
        radial-gradient(circle at 30% 30%, rgba(255,102,0,.22), transparent 55%),
        radial-gradient(circle at 65% 70%, rgba(255,255,255,.14), transparent 60%);
      transform:rotate(-10deg);
      filter:blur(.2px);
    }

    .play{
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-42%,-50%);
      width:0;
      height:0;
      border-top:8px solid transparent;
      border-bottom:8px solid transparent;
      border-left:13px solid rgba(255,255,255,.90);
      opacity:.95;
    }

    .reelLabel{
      display:flex;
      flex-direction:column;
      align-items:flex-start;
      gap:4px;
    }

    .reelLabel span{
      color:var(--muted);
      font-size:11px;
      letter-spacing:.16em;
      text-transform:uppercase;
    }

    .reelLabel strong{
      font-weight:400;
      font-size:13px;
      letter-spacing:.06em;
      color:var(--text);
    }

    /* Sections */
    section{
      padding:90px 0;
      border-top:1px solid var(--line2);
    }

    .kicker{
      color:var(--muted);
      letter-spacing:.18em;
      text-transform:uppercase;
      font-size:12px;
      display:flex;
      align-items:center;
      gap:14px;
      margin-bottom:28px;
    }

    .h2{
      margin:0;
      font-weight:300;
      letter-spacing:-.02em;
      font-size: clamp(34px, 4vw, 56px);
      line-height:1.05;
    }

    .h2 .accent{color:var(--accent); font-weight:500}

    .lede{
      margin-top:18px;
      max-width:760px;
      color:rgba(255,255,255,.82);
      font-weight:300;
      line-height:1.8;
      font-size:14px;
    }

    /* Services feature link */
    .svcFeature{
      margin-top:28px;
      display:flex;
      align-items:center;
      gap:14px;
      flex-wrap:wrap;
      padding:14px 16px;
      border:1px solid var(--line);
      border-radius:999px;
      background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01));
      width:max-content;
      max-width:100%;
    }

    .svcFeatureLabel{
      color:var(--muted);
      font-size:11px;
      letter-spacing:.18em;
      text-transform:uppercase;
    }

    .svcFeatureLink{
      color:var(--accent);
      font-size:12px;
      letter-spacing:.18em;
      text-transform:uppercase;
      position:relative;
      padding:6px 0;
    }

    .svcFeatureLink::after{
      content:"";
      position:absolute;
      left:0;
      bottom:0;
      height:1px;
      width:100%;
      background:var(--accent);
      transform:scaleX(0);
      transform-origin:left;
      transition:transform .25s ease;
      opacity:.85;
    }

    .svcFeatureLink:hover::after{transform:scaleX(1)}

    .svcFeatureMeta{
      color:var(--muted);
      font-size:12px;
      letter-spacing:.06em;
    }

    /* Services list — collection-like */
    .serviceList{
      margin-top:40px;
      border:1px solid var(--line);
      border-radius:22px;
      overflow:hidden;
      background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01));
    }

    .svc{
      display:grid;
      grid-template-columns: 70px 1fr auto;
      align-items:center;
      gap:18px;
      padding:20px 22px;
      border-top:1px solid var(--line2);
      transition:transform .22s ease, background .22s ease;
      position:relative;
    }
    .svc:first-child{border-top:none}

    .svc:hover{
      transform:translateY(-1px);
      background:rgba(255,255,255,.03);
    }

    .idx{
      color:var(--muted);
      letter-spacing:.18em;
      font-size:12px;
      text-transform:uppercase;
      display:flex;
      align-items:center;
      gap:10px;
    }

    .idx::after{
      content:"";
      height:1px;
      width:26px;
      background:var(--line);
    }

    .svcTitle{
      display:flex;
      flex-direction:column;
      gap:6px;
      min-width:0;
    }

    .svcTitle strong{
      font-weight:400;
      font-size:15px;
      letter-spacing:.02em;
    }

    .svcTitle span{
      color:rgba(255,255,255,.78);
      font-weight:300;
      font-size:13px;
      line-height:1.6;
    }

    .svcLink{
      color:var(--muted);
      font-size:12px;
      letter-spacing:.18em;
      text-transform:uppercase;
      display:flex;
      align-items:center;
      gap:10px;
      padding-left:10px;
    }

    .svcLink i{
      width:12px;
      height:12px;
      border-right:1px solid var(--muted);
      border-bottom:1px solid var(--muted);
      transform:rotate(-45deg);
      opacity:.8;
      transition:transform .22s ease, opacity .22s ease;
    }

    .svc:hover .svcLink i{transform:rotate(-45deg) translate(2px,-2px); opacity:1}

    .svc::after{
      content:"";
      position:absolute;
      left:22px;
      right:22px;
      bottom:10px;
      height:1px;
      background:rgba(255,102,0,.65);
      transform:scaleX(0);
      transform-origin:left;
      transition:transform .28s ease;
      opacity:.65;
    }

    .svc:hover::after{transform:scaleX(1)}

    /* About */
    .aboutGrid{
      margin-top:42px;
      display:grid;
      grid-template-columns: 1.2fr .8fr;
      gap:28px;
      align-items:start;
    }

    .editorial{
      border:1px solid var(--line);
      border-radius:22px;
      padding:26px;
      background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01));
    }

    .editorial p{
      margin:0;
      color:rgba(255,255,255,.82);
      font-weight:300;
      line-height:1.9;
      font-size:14px;
    }

    .editorial p strong{color:var(--text); font-weight:500}

    .stats{
      display:grid;
      gap:14px;
    }

    .stat{
      border:1px solid var(--line);
      border-radius:18px;
      padding:18px 18px 16px;
      background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01));
    }

    .stat strong{
      display:block;
      color:var(--accent);
      font-weight:600;
      font-size:22px;
      letter-spacing:-.02em;
    }

    .stat span{
      display:block;
      margin-top:8px;
      color:var(--muted);
      font-size:12px;
      letter-spacing:.18em;
      text-transform:uppercase;
      line-height:1.4;
    }

    /* Outcomes */
    .outcomes{
      margin-top:44px;
      display:grid;
      grid-template-columns: repeat(3, 1fr);
      gap:18px;
    }

    .out{
      border:1px solid var(--line);
      border-radius:22px;
      padding:22px;
      background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01));
      min-height:170px;
      position:relative;
      overflow:hidden;
      transition:transform .22s ease;
    }

    .out:hover{transform:translateY(-2px)}

    .out::before{
      content:"";
      position:absolute;
      inset:-30%;
      background:radial-gradient(circle at 30% 35%, rgba(255,102,0,.10), transparent 55%);
      opacity:.85;
      pointer-events:none;
    }

    .out h3{
      margin:0;
      font-weight:400;
      letter-spacing:.02em;
      font-size:14px;
      text-transform:uppercase;
      color:rgba(255,255,255,.92);
    }

    .out p{
      margin:14px 0 0;
      color:rgba(255,255,255,.78);
      font-weight:300;
      line-height:1.8;
      font-size:13px;
      position:relative;
    }

    .out .tag{
      margin-top:16px;
      display:inline-flex;
      align-items:center;
      gap:10px;
      color:var(--muted);
      font-size:11px;
      letter-spacing:.18em;
      text-transform:uppercase;
      position:relative;
    }

    .out .tag::before{content:""; height:1px; width:28px; background:var(--line)}

    /* Contact */
    .contactGrid{
      margin-top:40px;
      display:grid;
      grid-template-columns: 1.05fr .95fr;
      gap:22px;
      align-items:start;
    }

    form{
      border:1px solid var(--line);
      border-radius:22px;
      padding:22px;
      background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01));
    }

    label{
      display:block;
      color:var(--muted);
      font-size:11px;
      letter-spacing:.18em;
      text-transform:uppercase;
      margin:0 0 10px;
    }

    .field{margin-bottom:16px}

    input, textarea{
      width:100%;
      padding:14px 14px;
      border-radius:16px;
      border:1px solid var(--line);
      background:rgba(255,255,255,.02);
      color:var(--text);
      font-weight:300;
      font-size:14px;
      outline:none;
      transition:border-color .2s ease, transform .2s ease;
    }

    input:hover, textarea:hover{border-color:rgba(176,176,176,.45)}
    input:focus, textarea:focus{border-color:rgba(255,102,0,.55)}

    textarea{min-height:140px; resize:vertical}

    .send{
      width:100%;
      display:flex;
      gap:12px;
      align-items:center;
      justify-content:center;
      padding:14px 16px;
      border-radius:16px;
      border:1px solid rgba(255,102,0,.55);
      background:rgba(255,102,0,.08);
      color:var(--accent);
      letter-spacing:.18em;
      text-transform:uppercase;
      font-size:12px;
      cursor:pointer;
      transition:transform .22s ease;
    }
    .send:hover{transform:translateY(-1px)}

    .contactAside{
      border:1px solid var(--line);
      border-radius:22px;
      padding:24px;
      background:linear-gradient(180deg, rgba(255,255,255,.02), rgba(255,255,255,.01));
      position:relative;
      overflow:hidden;
    }

    .contactAside::before{
      content:"";
      position:absolute;
      inset:-25%;
      background:radial-gradient(circle at 70% 30%, rgba(255,102,0,.10), transparent 60%);
      opacity:.85;
      pointer-events:none;
    }

    .contactAside p{
      margin:0;
      color:rgba(255,255,255,.82);
      font-weight:300;
      line-height:1.9;
      font-size:14px;
      position:relative;
    }

    .social{
      margin-top:18px;
      display:flex;
      gap:12px;
      flex-wrap:wrap;
      position:relative;
    }

    .pill{
      border:1px solid var(--line);
      border-radius:999px;
      padding:10px 12px;
      font-size:11px;
      letter-spacing:.18em;
      text-transform:uppercase;
      color:var(--muted);
      background:rgba(255,255,255,.02);
      transition:transform .22s ease, border-color .22s ease;
    }
    .pill:hover{transform:translateY(-1px); border-color:rgba(176,176,176,.45)}

    footer{
      padding:26px 0 44px;
      border-top:1px solid var(--line2);
      color:var(--muted);
    }

    .foot{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:18px;
      flex-wrap:wrap;
      letter-spacing:.14em;
      text-transform:uppercase;
      font-size:11px;
    }

    /* Reveal */
    .reveal{opacity:0; transform:translateY(14px); transition:opacity .7s ease, transform .7s ease}
    .reveal.in{opacity:1; transform:translateY(0)}

    /* Modal */
    .modal{
      position:fixed;
      inset:0;
      background:rgba(26,26,46,.92);
      display:none;
      place-items:center;
      z-index:80;
      padding:24px;
    }
    .modal.open{display:grid}

    .modalCard{
      width:min(920px, 100%);
      border-radius:26px;
      border:1px solid var(--line);
      background:linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02));
      box-shadow:var(--shadow);
      overflow:hidden;
      position:relative;
    }

    .modalTop{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:16px;
      padding:16px 18px;
      border-bottom:1px solid var(--line2);
    }

    .modalTop strong{
      font-size:12px;
      letter-spacing:.18em;
      text-transform:uppercase;
      color:var(--muted);
      font-weight:500;
    }

    .x{
      width:40px;
      height:40px;
      border-radius:999px;
      border:1px solid var(--line);
      background:transparent;
      cursor:pointer;
      display:grid;
      place-items:center;
      transition:transform .2s ease;
      color:var(--muted);
    }

    .x:hover{transform:translateY(-1px)}

    .reelFrame{
      aspect-ratio: 16 / 9;
      display:grid;
      place-items:center;
      position:relative;
      overflow:hidden;
    }

    .reelFrame::before{
      content:"";
      position:absolute;
      inset:-20%;
      background:
        radial-gradient(circle at 35% 35%, rgba(255,102,0,.16), transparent 55%),
        radial-gradient(circle at 70% 70%, rgba(255,255,255,.10), transparent 60%);
      filter:blur(.2px);
      opacity:.9;
    }

    .reelText{
      position:relative;
      text-align:left;
      width:min(560px, 86%);
    }

    .reelText h4{
      margin:0;
      font-weight:300;
      font-size: clamp(30px, 3.6vw, 46px);
      letter-spacing:-.02em;
      line-height:1.08;
    }

    .reelText h4 .accent{color:var(--accent); font-weight:500}

    .reelText p{
      margin:14px 0 0;
      color:rgba(255,255,255,.82);
      font-weight:300;
      line-height:1.8;
      font-size:14px;
    }

    /* Responsive */
    @media (max-width: 980px){
      nav{display:none}
      .topbar{grid-template-columns: 1fr 1fr}
      .right{gap:12px}
      .chip{display:none}

      .heroGrid{
        grid-template-columns: 1fr;
        grid-template-rows:auto auto auto auto;
        border-left:none; border-right:none;
      }
      .vline{display:none}

      .metaBlock{padding-top:10px}
      .heroTitle{grid-column:1; grid-row:2; padding:6px 0 0}
      .heroRightMeta{grid-column:1; grid-row:1; justify-content:flex-start; padding:0}
      .reel{grid-column:1; grid-row:3; justify-content:flex-start; padding:10px 0 0}

      .heroFoot{grid-template-columns: 1fr; gap:10px}
      .heroFoot .leftNote, .heroFoot .midStats, .heroFoot .rightNote{padding:0 0 18px}
      .heroFoot .midStats{flex-direction:column; align-items:flex-start}

      .aboutGrid{grid-template-columns:1fr}
      .outcomes{grid-template-columns:1fr}
      .contactGrid{grid-template-columns:1fr}
    }

    @media (max-width: 520px){
      .wrap{padding:0 18px}
      .hero{padding:22px 0 56px}
      .profile{width:100%}
      .cta{display:none}
    }
  </style>
</head>

<body>
  <header>
    <div class="wrap">
      <div class="topbar">
        <div class="brand">
          <button class="burger" aria-label="Open menu" type="button">
            <span></span>
          </button>
          <div class="brandname" aria-label="Frontier Vibe Technologies">
            <strong>Frontier Vibe</strong>
            <em>Technologies</em>
          </div>
        </div>

        <nav aria-label="Primary">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div class="right">
          <a class="cta" href="#contact">Contact Us</a>
        </div>
      </div>
    </div>
  </header>

  <main id="home">
    <div class="hero">
      <div class="geom" aria-hidden="true">
        <svg viewBox="0 0 1200 740" preserveAspectRatio="none">
          <path d="M 810 520 C 940 420 1030 420 1200 470" fill="none" stroke="rgba(176,176,176,.22)" stroke-width="1" />
          <path d="M 740 560 C 910 440 1030 450 1200 520" fill="none" stroke="rgba(176,176,176,.14)" stroke-width="1" />
          <path d="M 580 650 C 740 520 920 520 1200 610" fill="none" stroke="rgba(176,176,176,.12)" stroke-width="1" />
          <path d="M 0 590 C 210 520 370 520 520 560" fill="none" stroke="rgba(176,176,176,.10)" stroke-width="1" />
          <circle cx="860" cy="525" r="118" fill="none" stroke="rgba(176,176,176,.14)" stroke-width="1" />
          <circle cx="860" cy="525" r="162" fill="none" stroke="rgba(176,176,176,.10)" stroke-width="1" />
        </svg>
      </div>

      <div class="wrap">
        <div class="heroGrid">
          <div class="vline v1" aria-hidden="true"></div>
          <div class="vline v2" aria-hidden="true"></div>

          <div class="metaBlock padded reveal">
            <div class="metaTitle">
              <span>New</span>
              <span class="dash" aria-hidden="true"></span>
              <span>AI Capabilities</span>
            </div>

            <div class="profile" role="group" aria-label="Curated by">
              <div class="avatar" aria-hidden="true"></div>
              <div>
                <small>Curated by</small>
                <span>Frontier Studio</span>
              </div>
            </div>
          </div>

          <div class="heroRightMeta reveal" aria-label="Hero meta">
            <div class="tiny"><span>Since</span><span class="dash" aria-hidden="true"></span><span>2020</span></div>
            <div class="tiny"><span>Built for</span><span class="dash" aria-hidden="true"></span><span>Growth Teams</span></div>
          </div>

          <div class="heroTitle reveal">
            <h1>
              <span class="accent">Pioneering</span><br>
              AI for Digital<br>
              Growth &amp;<br>
              Automation
            </h1>
            <div class="subline">
              We design <strong>AI-first systems</strong> that feel editorial in craft and industrial in reliability — from search visibility to operational automation.
            </div>
          </div>

          <div class="heroFoot">
            <div class="leftNote reveal">
              <span>New</span>
              <span class="dash" aria-hidden="true"></span>
              <span>Lookbook 25</span>
            </div>

            <div class="midStats reveal">
              <div class="stackNum" aria-label="Unique systems">
                <strong>8</strong>
                <span>Collection<br>Items</span>
              </div>
              <div class="midCopy">
                A curated set of capabilities built to elevate growth performance, automate workflows, and make your brand discoverable in AI-driven search.
              </div>
            </div>

            <div class="rightNote reveal">
              <span>FW</span>
              <span class="dash" aria-hidden="true"></span>
              <span>2025/2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section id="services">
      <div class="wrap">
        <div class="kicker reveal"><span>Services</span><span class="dash" aria-hidden="true"></span><span>Collection</span></div>
        <h2 class="h2 reveal">Five ways we build <span class="accent">AI advantage</span>.</h2>
        

        <div class="svcFeature reveal" role="note" aria-label="Product link">
          <span class="svcFeatureLabel">Product</span>
          <span class="dash" aria-hidden="true"></span>
          <a class="svcFeatureLink" href="https://www.storyflick.ai" target="_blank" rel="noopener">Storyflick.ai</a>
          <span class="svcFeatureMeta">Faceless video automation, packaged.</span>
        </div>

        <div class="serviceList">
          <a class="svc" role="listitem" href="#contact">
            <div class="idx">01</div>
            <div class="svcTitle">
              <strong>AI-driven content &amp; faceless video automation</strong>
              <span>Generate, iterate, and ship assets at speed — tuned for performance and consistency.</span>
            </div>
            <div class="svcLink"><span>Explore</span><i aria-hidden="true"></i></div>
          </a>

          <a class="svc" role="listitem" href="#contact">
            <div class="idx">02</div>
            <div class="svcTitle">
              <strong>SEO &amp; Answer Engine Optimisation (AEO)</strong>
              <span>Structure your site for AI search, rich answers, and intent-led discovery.</span>
            </div>
            <div class="svcLink"><span>Explore</span><i aria-hidden="true"></i></div>
          </a>

          <a class="svc" role="listitem" href="#contact">
            <div class="idx">03</div>
            <div class="svcTitle">
              <strong>AI chatbot &amp; customer assistant</strong>
              <span>Guided conversations that recommend, qualify, and resolve — with brand-grade tone.</span>
            </div>
            <div class="svcLink"><span>Explore</span><i aria-hidden="true"></i></div>
          </a>

          <a class="svc" role="listitem" href="#contact">
            <div class="idx">04</div>
            <div class="svcTitle">
              <strong>Social commerce &amp; eCommerce growth</strong>
              <span>Full-funnel systems for acquisition, conversion, and repeat — built for modern feeds.</span>
            </div>
            <div class="svcLink"><span>Explore</span><i aria-hidden="true"></i></div>
          </a>

          <a class="svc" role="listitem" href="#contact">
            <div class="idx">05</div>
            <div class="svcTitle">
              <strong>Custom AI automation for operations</strong>
              <span>Reduce manual work across marketing ops, reporting, and internal workflows.</span>
            </div>
            <div class="svcLink"><span>Explore</span><i aria-hidden="true"></i></div>
          </a>
        </div>
      </div>
    </section>

    <section id="about">
      <div class="wrap">
        <div class="kicker reveal"><span>About</span><span class="dash" aria-hidden="true"></span><span>Philosophy</span></div>
        <h2 class="h2 reveal">Minimal surface. <span class="accent">Maximum output</span>.</h2>
        <p class="lede reveal">
          We build systems that are elegant on the outside and uncompromising underneath — designed for reliability, clarity, and momentum.
        </p>

        <div class="aboutGrid">
          <div class="editorial reveal">
            <p>
              Frontier Vibe Technologies partners with founders and growth teams to turn AI into a durable advantage. We combine <strong>product-grade engineering</strong> with <strong>performance marketing rigor</strong> — so the work ships fast, learns faster, and stays accountable to outcomes.
            </p>
          </div>
          <div class="stats reveal" aria-label="Highlights">
            <div class="stat">
              <strong>10+</strong>
              <span>AI systems deployed</span>
            </div>
            <div class="stat">
              <strong>20+</strong>
              <span>Growth teams enabled</span>
            </div>
            <div class="stat">
              <strong>2+</strong>
              <span>Years building with AI</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="outcomes">
      <div class="wrap">
        <div class="kicker reveal"><span>Outcomes</span><span class="dash" aria-hidden="true"></span><span>Signals</span></div>
        <h2 class="h2 reveal">What changes when the system is <span class="accent">AI-first</span>.</h2>
        <p class="lede reveal">
          The work is designed to compound: clearer decisions, faster loops, and stronger visibility across the surfaces that matter.
        </p>

        <div class="outcomes">
          <div class="out reveal">
            <h3>Revenue acceleration</h3>
            <p>Improve acquisition efficiency through structured experimentation, creative iteration, and intent-aligned journeys.</p>
            <div class="tag">Full-funnel performance</div>
          </div>
          <div class="out reveal">
            <h3>Automation efficiency</h3>
            <p>Reduce repeated tasks across ops and reporting — freeing teams to focus on strategy, not admin.</p>
            <div class="tag">Operational leverage</div>
          </div>
          <div class="out reveal">
            <h3>AI-first visibility</h3>
            <p>Become discoverable in AI-driven search with clean structure, semantic layers, and answer-ready content.</p>
            <div class="tag">Search &amp; AEO</div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact">
      <div class="wrap">
        <div class="kicker reveal"><span>Contact</span><span class="dash" aria-hidden="true"></span><span>Initiate</span></div>
        <h2 class="h2 reveal">Let's build a <span class="accent">cleaner</span> system.</h2>
        <p class="lede reveal">
          Share what you're shipping — we'll respond with a tight plan: scope, timeline, and the fastest path to impact.
        </p>

        <div class="contactGrid">
          <form class="reveal" onsubmit="return false" aria-label="Contact form">
            <div class="field">
              <label for="name">Name</label>
              <input id="name" name="name" type="text" autocomplete="name" placeholder="Your name" />
            </div>
            <div class="field">
              <label for="email">Email</label>
              <input id="email" name="email" type="email" autocomplete="email" placeholder="you@company.com" />
            </div>
            <div class="field">
              <label for="message">Message</label>
              <textarea id="message" name="message" placeholder="A short brief — goals, constraints, timelines."></textarea>
            </div>
            <button class="send" type="submit">
              <span>Send</span>
              <span aria-hidden="true" class="dash" style="width:38px;background:rgba(255,102,0,.55)"></span>
              <span>Request a capability deck</span>
            </button>
          </form>

          <aside class="contactAside reveal" aria-label="Contact notes">
            <p>
              Prefer a direct route? Reference <strong>Storyflick.ai</strong> if your focus is faceless video automation. For SEO and AEO work, mention your current CMS and target markets.
            </p>
            <div class="social" aria-label="Social links">
              <a class="pill" href="#" aria-label="LinkedIn (placeholder)">LinkedIn</a>
              <a class="pill" href="#" aria-label="X (placeholder)">X</a>
              <a class="pill" href="#services" aria-label="Back to services">Services</a>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <footer>
      <div class="wrap">
        <div class="foot">
          <span>Frontier Vibe Technologies</span>
          <span>© <span id="year"></span></span>
          <span>Editorial AI Systems</span>
        </div>
      </div>
    </footer>
  </main>

  <div class="modal" id="reel" aria-hidden="true">
    <div class="modalCard">
      <div class="modalTop">
        <strong>System Preview</strong>
        <button class="x" aria-label="Close" type="button" onclick="closeModal()">×</button>
      </div>
      <div class="reelFrame">
        <div class="reelText">
          <h4>
            A compact set of <span class="accent">AI systems</span><br>
            built to ship.
          </h4>
          <p>
            This preview is intentionally minimal — a motion placeholder that mirrors the catalog feel. Swap this area for your own reel video when ready.
          </p>
        </div>
      </div>
    </div>
  </div>

  <script>
    // Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Scroll reveal
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) e.target.classList.add('in');
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    // Minimal burger behavior (non-intrusive)
    document.querySelector('.burger').addEventListener('click', () => {
      const a = document.querySelector('#services');
      if (a) a.scrollIntoView({behavior:'smooth', block:'start'});
    });
  </script>
</body>
</html>
`;

export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);
        const hostname = url.hostname;

        // Redirect www to apex domain
        if (hostname.startsWith('www.')) {
            const apexDomain = hostname.replace('www.', '');
            return Response.redirect(`https://${apexDomain}${url.pathname}${url.search}`, 301);
        }

        // Serve index.html for root path and paths without .html extension
        if (url.pathname === '/' || url.pathname === '/index') {
            return new Response(HTML_CONTENT, {
                headers: {
                    'Content-Type': 'text/html;charset=UTF-8',
                    'Cache-Control': 'public, max-age=3600',
                },
            });
        }

        // 404 for other paths
        return new Response('Not Found', { status: 404 });
    },
};
