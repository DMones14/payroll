<?php
// Main entry point for PayrollX Pro PH — serves the single-page app shell.
// Reachable at http://localhost/payrollx/ (Apache resolves index.php first).
declare(strict_types=1);

// Appends each asset's last-modified time so browsers pick up edits to
// style.css / storage.js / app.js without needing a hard refresh.
function asset(string $file): string
{
    $path = __DIR__ . DIRECTORY_SEPARATOR . $file;
    $stamp = is_file($path) ? filemtime($path) : time();
    return htmlspecialchars($file . '?v=' . $stamp, ENT_QUOTES);
}

$APP_TITLE = 'OCEANWIDE - PAYROLL';
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= htmlspecialchars($APP_TITLE, ENT_QUOTES) ?></title>
<link rel="icon" type="image/png" href="images/logo-email.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= asset('style.css') ?>">
</head>
<body>
<div class="bg"></div><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
<canvas id="plank"></canvas>
<svg width="0" height="0" style="position:absolute"><defs>
<linearGradient id="bootGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="#5ea3ff"/></linearGradient>
<linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="#5ea3ff"/></linearGradient>
<linearGradient id="gBrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d27e"/><stop offset="1" stop-color="#d99a26"/></linearGradient>
<linearGradient id="gLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="#5ea3ff"/></linearGradient>
</defs></svg>

<div id="boot">
  <div class="boot-mark"><img src="images/whitelogotext.png" alt="Oceanwide" class="boot-logo-img"></div>
  <div class="boot-sub">Pro · Philippines</div>
  <svg class="boot-wave" width="180" height="26" viewBox="0 0 180 26"><path d="M4 16 C 26 2, 44 30, 66 16 S 108 2, 130 16 S 168 26, 176 12"/></svg>
  <div class="boot-bar"><i></i></div>
  <div class="boot-tip" id="bootTip">Raising the anchor…</div>
</div>

<div id="auth">
  <div class="auth-wrap">
    <div class="auth-brand">
      <div class="bm"><img src="images/whitelogotext.png" alt="PayrollX Pro PH" class="auth-logo-img"></div>
      <div class="bs">Oceanwide · Enterprise Payroll</div>
    </div>
    <div class="card auth-card">
      <div class="seg" role="tablist">
        <button id="tabAdmin" class="on" onclick="UI.authTab('admin')">Admin / HR</button>
        <button id="tabEmp" onclick="UI.authTab('emp')">Employee</button>
      </div>
      <form id="loginForm" onsubmit="return Auth.login(event)">
        <div class="fld"><label id="lbUser">Username</label>
          <div class="in"><input id="inUser" autocomplete="username" placeholder="admin" required></div>
        </div>
        <div class="fld"><label>Password</label>
          <div class="in"><input id="inPass" type="password" autocomplete="current-password" placeholder="••••••••" required>
            <button type="button" class="eye" onclick="UI.peek(this)" aria-label="Show password"></button>
          </div>
        </div>
        <div class="fld" id="capWrap"><label>Security check</label>
          <div class="cap"><div class="cq" id="capQ">3 + 4</div>
            <div class="in" style="flex:1"><input id="capA" inputmode="numeric" placeholder="Answer" autocomplete="off"></div>
          </div>
        </div>
        <div class="auth-row">
          <label class="ck"><input type="checkbox" id="ckRemember" checked> Remember me</label>
          <span class="xs2" id="authHint">Session on this device</span>
        </div>
        <button class="btn block" type="submit" id="btnLogin">Sign in securely</button>
      </form>
      <div class="auth-links">
        <a href="#" onclick="Auth.forgot();return false">Forgot password?</a>
        <a href="#" onclick="Auth.faceLogin();return false" id="qrLink">Face sign-in</a>
      </div>
      <div class="auth-note" id="demoNote"><b>Demo access</b> — Admin: <b>admin / Qweqwe123</b> · HR: <b>hr / hr123</b><br>Employees: employee no. (e.g. <b>OMSC-2026-004</b>) / <b>omsc123</b></div>
    </div>
  </div>
</div>

<div id="app">
  <div id="sbBackdrop" onclick="UI.toggleDrawer(false)"></div>
  <aside class="sb" id="sb">
    <div class="sb-logo">
      <img id="logoIc" src="images/LOGO.png" alt="Oceanwide" class="sb-logo-img">
      <img src="images/LOGOOceanwide.png" alt="Oceanwide Maritime Services Corp." class="sb-brand-img">
    </div>
    <nav class="nv" id="nav"></nav>
    <div class="sb-user" id="sbUser"></div>
  </aside>
  <div class="main">
    <header class="top">
      <button class="icobtn hamBtn" id="hamBtn" onclick="UI.toggleDrawer()" aria-label="Open menu"><span id="hamIc"></span></button>
      <div class="tt"><h1 id="topTitle">Dashboard</h1><div class="bc" id="topCrumb">Overview</div></div>
      <div class="sp"></div>
      <div class="chipbar">
        <div class="srch"><span id="srchIc"></span><input id="globalSearch" placeholder="Search employees…" oninput="UI.globalSearch(this.value)"></div>
        <div class="tchip hidesm" title="Philippine Standard Time"><span id="clkIc"></span><b id="liveClock">--:--:--</b><span id="liveDate"></span></div>
        <div class="tchip hidesm" id="wxChip" title="Sample weather widget"></div>
        <div style="position:relative">
          <button class="icobtn" id="bellBtn" onclick="UI.togglePop('notifPop')" aria-label="Notifications"><span id="bellIc"></span><span class="dot" id="bellDot" style="display:none"></span></button>
          <div class="pop card" id="notifPop" style="display:none"></div>
        </div>
        <button class="icobtn" id="themeBtn" onclick="UI.toggleTheme(event)" aria-label="Toggle theme"></button>
        <div style="position:relative">
          <button class="icobtn" style="width:auto;padding:0 4px;background:none;border:none" onclick="UI.togglePop('userPop')" aria-label="Account"><span id="topAv"></span></button>
          <div class="pop card" id="userPop" style="display:none;width:230px"></div>
        </div>
      </div>
    </header>
    <div id="page"></div>
    <footer class="appftr" id="appFtr"></footer>
  </div>
</div>

<div id="mask"><div class="modal card" id="modalBox"></div></div>
<div id="toasts"></div>
<div id="printArea"></div>

<script src="<?= asset('storage.js') ?>"></script>
<script src="<?= asset('app.js') ?>"></script>
</body>
</html>
