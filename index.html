<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Cache-Control" content="no-cache, must-revalidate">
    <meta http-equiv="Pragma" content="no-cache">
    <meta http-equiv="Expires" content="0">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <title>Fre Haymanot</title>
    <link rel="manifest" href="./manifest.webmanifest">
    <meta name="theme-color" content="#080c14">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="Fre Haymanot">
    <link rel="icon" type="image/png" sizes="192x192" href="./icon-192.png">
    <link rel="icon" type="image/png" sizes="512x512" href="./icon-512.png">
    <link rel="apple-touch-icon" sizes="192x192" href="./icon-192.png">
    <link rel="apple-touch-icon" sizes="512x512" href="./icon-512.png">
    <style>html.fh-installed #settings-install-card { display: none !important; }</style>
    <script>
      window.__fhDeferredInstallPrompt = null;
      window.__fhInstallPromptWaiters = [];
      window.__fhInstalledKey =
        'fh_pwa_installed_v1:' +
        (location.pathname || '/').replace(/\/index\.html$/i, '/').toLowerCase();
      window.__fhDisplayModes = [
        '(display-mode: standalone)',
        '(display-mode: fullscreen)',
        '(display-mode: minimal-ui)',
        '(display-mode: window-controls-overlay)'
      ];
      window.__fhIsStandaloneMode = function () {
        try {
          if (window.navigator.standalone === true) return true;
          if ((document.referrer || '').indexOf('android-app://') === 0) return true;
          for (var i = 0; i < window.__fhDisplayModes.length; i++) {
            if (window.matchMedia && window.matchMedia(window.__fhDisplayModes[i]).matches) return true;
          }
        } catch (e) {}
        return false;
      };
      window.__fhIsAppInstalled = function () {
        if (window.__fhIsStandaloneMode()) return true;
        try {
          return localStorage.getItem(window.__fhInstalledKey) === '1';
        } catch (e) {
          return false;
        }
      };
      window.__fhSyncInstalledClass = function () {
        var installed = window.__fhIsAppInstalled();
        if (document.documentElement) {
          document.documentElement.classList.toggle('fh-installed', installed);
        }
        return installed;
      };
      window.__fhSyncInstalledClass();
      if (window.matchMedia) {
        window.__fhDisplayModes.forEach(function (q) {
          var mq = window.matchMedia(q);
          var onChange = function () {
            window.__fhSyncInstalledClass();
            if (typeof window.__fhUpdateInstallUI === 'function') window.__fhUpdateInstallUI();
          };
          if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange);
          else if (typeof mq.addListener === 'function') mq.addListener(onChange);
        });
      }
      window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        window.__fhDeferredInstallPrompt = e;
        if (!window.__fhIsStandaloneMode()) {
          try { localStorage.removeItem(window.__fhInstalledKey); } catch (err) {}
        }
        window.__fhSyncInstalledClass();
        if (typeof window.__fhUpdateInstallUI === 'function') window.__fhUpdateInstallUI();
        while (window.__fhInstallPromptWaiters.length) {
          var fn = window.__fhInstallPromptWaiters.shift();
          try { fn(e); } catch (err) {}
        }
      });
      window.addEventListener('appinstalled', function () {
        window.__fhDeferredInstallPrompt = null;
        try { localStorage.setItem(window.__fhInstalledKey, '1'); } catch (err) {}
        window.__fhSyncInstalledClass();
        if (typeof window.__fhUpdateInstallUI === 'function') window.__fhUpdateInstallUI();
      });
      if (
        'serviceWorker' in navigator &&
        (location.protocol === 'https:' ||
          location.hostname === 'localhost' ||
          location.hostname === '127.0.0.1')
      ) {
        navigator.serviceWorker
          .register('./sw.js', { scope: './', updateViaCache: 'none' })
          .catch(function () {});
      }
    </script>

    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/qr-code-styling@1.5.0/lib/qr-code-styling.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --apk-bg: #080c14;
            --apk-surface: #0f1623;
            --apk-surface-2: #151e2e;
            --apk-border: rgba(255, 255, 255, 0.08);
            --apk-border-strong: rgba(255, 255, 255, 0.14);
            --apk-accent: #6366f1;
            --apk-accent-deep: #4f46e5;
            --apk-text: #f8fafc;
            --apk-muted: #94a3b8;
            --apk-ease: cubic-bezier(0.16, 1, 0.3, 1);
        }
        * { box-sizing: border-box; }
        body {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            -webkit-tap-highlight-color: transparent;
            -webkit-touch-callout: none;
            overscroll-behavior-y: contain;
            background-color: var(--apk-bg);
            background-image:
                radial-gradient(ellipse 90% 42% at 50% -10%, rgba(79, 70, 229, 0.18), transparent 70%),
                radial-gradient(ellipse 70% 35% at 85% 105%, rgba(16, 185, 129, 0.07), transparent 65%);
            background-attachment: fixed;
            color: var(--apk-text);
            height: 100dvh;
            width: 100vw;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            padding-top: env(safe-area-inset-top);
        }
        button, nav, summary, .apk-appbar, .att-toolbar, .cls-icon-btn {
            user-select: none;
            -webkit-user-select: none;
        }
        .tabular-nums, .att-table td, .att-countdown, #cam-countdown {
            font-variant-numeric: tabular-nums;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .fade-in { animation: fadeIn 0.18s var(--apk-ease) forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

        /* ===== Native Android APK Top App Bar & Surfaces ===== */
        .apk-appbar {
            position: sticky;
            top: 0;
            z-index: 45;
            display: flex;
            align-items: center;
            gap: 10px;
            min-height: 56px;
            margin: 0 -16px 14px;
            padding: 8px 16px;
            background: rgba(8, 12, 20, 0.88);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border-bottom: 1px solid var(--apk-border);
        }
        .apk-appbar.edge-tight { margin: 0 -8px 14px; padding: 8px 12px; }
        .apk-appbar-title {
            font-size: 1.05rem;
            font-weight: 700;
            letter-spacing: -0.015em;
            color: #f8fafc;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .apk-back-btn {
            width: 40px;
            height: 40px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--apk-border);
            color: #e2e8f0;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            cursor: pointer;
            transition: background 0.15s var(--apk-ease), transform 0.15s var(--apk-ease);
        }
        .apk-back-btn:active { transform: scale(0.93); background: rgba(255, 255, 255, 0.12); }

        .apk-surface {
            background: var(--apk-surface);
            border: 1px solid var(--apk-border);
            border-radius: 20px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
        }
        .apk-input {
            width: 100%;
            min-height: 48px;
            background: #111927;
            border: 1px solid var(--apk-border-strong);
            border-radius: 14px;
            padding: 12px 14px;
            color: #f8fafc;
            font-size: 0.94rem;
            transition: border-color 0.15s var(--apk-ease), box-shadow 0.15s var(--apk-ease);
            outline: none;
        }
        .apk-input:focus {
            border-color: var(--apk-accent);
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
        }

        /* ===== Bottom Navigation (matches Archive / Download .fri-btn style) ===== */
        #bottom-nav-bar {
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 50;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            gap: 14px;
            padding: 10px 14px calc(14px + env(safe-area-inset-bottom));
            background: transparent;
            border: 0;
            box-shadow: none;
            pointer-events: none;
        }
        #bottom-nav-bar.hidden { display: none !important; }
        .apk-nav-item {
            flex: 0 0 56px;
            min-width: 0;
            background: transparent;
            border: 0;
            padding: 0;
            color: #94a3b8;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 5px;
            cursor: pointer;
            pointer-events: auto;
            -webkit-tap-highlight-color: transparent;
            transition: color 0.15s var(--apk-ease), transform 0.15s var(--apk-ease);
        }
        .apk-nav-item:active { transform: scale(0.92); }
        .apk-nav-pill {
            width: 48px;
            height: 48px;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            background: rgba(99, 102, 241, 0.16);
            color: #c7d2fe;
            border: 1px solid rgba(129, 140, 248, 0.28);
            box-shadow: none;
            transition: background 0.15s var(--apk-ease), color 0.15s var(--apk-ease), border-color 0.15s var(--apk-ease), box-shadow 0.15s var(--apk-ease), transform 0.15s var(--apk-ease);
        }
        .apk-nav-item:active .apk-nav-pill {
            background: rgba(99, 102, 241, 0.28);
        }
        .apk-nav-label {
            font-size: 0.63rem;
            font-weight: 600;
            letter-spacing: 0.01em;
            line-height: 1.1;
            white-space: nowrap;
            text-align: center;
            color: #94a3b8;
        }
        .apk-nav-item.active .apk-nav-label { color: #c7d2fe; font-weight: 700; }
        .apk-nav-item.active .apk-nav-pill {
            background: rgba(99, 102, 241, 0.34);
            border-color: rgba(129, 140, 248, 0.72);
            color: #ffffff;
            box-shadow: 0 4px 14px rgba(79, 70, 229, 0.32);
        }

        /* ===== Native Action Strip (Attendance Toolbar) ===== */
        .att-toolbar {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 4px;
            width: 100%;
            margin: 2px 0 12px;
            padding: 10px 6px;
            background: var(--apk-surface);
            border: 1px solid var(--apk-border);
            border-radius: 18px;
            box-sizing: border-box;
        }
        .fri-btn {
            width: 44px;
            height: 44px;
            border-radius: 14px;
            background: rgba(99, 102, 241, 0.16);
            color: #c7d2fe;
            border: 1px solid rgba(129, 140, 248, 0.28);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 17px;
            cursor: pointer;
            transition: transform 0.15s var(--apk-ease), background 0.15s var(--apk-ease);
            flex-shrink: 0;
        }
        .fri-btn:active { transform: scale(0.92); background: rgba(99, 102, 241, 0.28); }
        .fri-btn.running {
            background: #dc2626;
            color: #fff;
            border-color: #f87171;
            box-shadow: 0 0 16px rgba(220, 38, 38, 0.48);
        }
        .fri-btn.small { width: 44px; height: 44px; font-size: 16px; }
        .fri-btn-col { display: flex; flex: 1 1 0; min-width: 0; flex-direction: column; align-items: center; gap: 5px; }
        .fri-btn-label { font-size: 0.63rem; color: #94a3b8; font-weight: 600; letter-spacing: 0.01em; text-align: center; line-height: 1.1; }
        .att-countdown {
            display: none;
            align-items: center;
            gap: 5px;
            font-size: 15px;
            font-weight: 700;
            color: #c7d2fe;
            margin: 0 0 0 auto;
            background: rgba(79, 70, 229, 0.18);
            border: 1px solid rgba(129, 140, 248, 0.32);
            padding: 5px 11px;
            border-radius: 12px;
        }
        .att-countdown.active { display: flex; }
        .att-countdown-min { font-size: 0.62rem; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; }
        #cam-countdown {
            position: absolute;
            top: calc(18px + env(safe-area-inset-top));
            left: 0;
            text-align: left;
            padding-left: 18px;
            font-size: 46px;
            font-weight: 800;
            color: #c7d2fe;
            z-index: 15;
            display: none;
            text-shadow: 0 4px 16px rgba(0, 0, 0, 0.85);
            pointer-events: none;
        }
        #cam-countdown.active { display: block; }
        .att-countdown.warning, #cam-countdown.warning { color: #f87171; animation: cdPulse 1s infinite; }
        @keyframes cdPulse { 0% { transform: scale(1); } 50% { transform: scale(1.06); } 100% { transform: scale(1); } }

        /* ===== Native APK Dialogs & Sheets ===== */
        .fri-modal { position: fixed; inset: 0; background: rgba(4, 7, 14, 0.84); z-index: 200; display: none; align-items: center; justify-content: center; backdrop-filter: blur(8px); }
        .fri-modal.active { display: flex; }
        .fri-modal-box {
            background: #111827;
            padding: 22px;
            border-radius: 22px;
            width: 92%;
            max-width: 420px;
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
            border: 1px solid var(--apk-border-strong);
            animation: popIn 0.2s var(--apk-ease);
        }
        .fri-modal-box h3 { color: #f8fafc; margin-bottom: 14px; font-size: 1.08rem; font-weight: 700; text-align: center; }
        .fri-modal-box input {
            width: 100%;
            min-height: 46px;
            padding: 11px 14px;
            border: 1px solid var(--apk-border-strong);
            border-radius: 12px;
            background: #0b111d;
            color: #f8fafc;
            font-size: 0.95rem;
            box-sizing: border-box;
            outline: none;
        }
        .fri-modal-box input:focus { border-color: var(--apk-accent); }
        .fri-modal-btns { display: flex; gap: 10px; margin-top: 16px; }
        .fri-modal-btn { flex: 1; min-height: 44px; padding: 11px; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; font-size: 0.95rem; transition: transform 0.14s var(--apk-ease); }
        .fri-modal-btn:active { transform: scale(0.97); }
        .fri-btn-primary { background: var(--apk-accent-deep); color: #fff; }
        .fri-btn-primary:hover { background: #4338ca; }
        .fri-btn-cancel { background: #1e293b; color: #e2e8f0; border: 1px solid var(--apk-border); }
        .fri-x { background: none; border: none; color: #94a3b8; font-size: 1.6rem; cursor: pointer; width: 38px; height: 38px; display: inline-flex; align-items: center; justify-content: center; border-radius: 10px; }
        @keyframes popIn { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }

        /* ===== History ===== */
        .history-list { flex: 1; overflow-y: auto; margin-top: 14px; display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 10px; align-content: start; }
        .history-item { background: #0f1623; border: 1px solid var(--apk-border); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 4px; }
        .history-item:hover { border-color: rgba(99, 102, 241, 0.5); }
        .history-item-title { color: #f8fafc; font-weight: 700; font-size: 0.94rem; word-break: break-word; }
        .history-item-meta { color: #94a3b8; font-size: 0.74rem; }
        .history-item-count { color: #a5b4fc; font-size: 0.84rem; font-weight: 700; font-variant-numeric: tabular-nums; }
        .history-item-actions { display: flex; gap: 8px; margin-top: 8px; }
        .history-action-btn { flex: 1; min-height: 36px; padding: 7px; border-radius: 10px; border: none; cursor: pointer; font-size: 0.78rem; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 5px; }
        .h-view { background: #1e293b; color: #f1f5f9; }
        .h-download { background: #4f46e5; color: #fff; }
        .h-delete { background: #991b1b; color: #fff; }
        .fri-clear-btn { background: #4f46e5; color: #fff; border: none; padding: 8px 14px; border-radius: 10px; font-weight: 600; font-size: 0.82rem; cursor: pointer; display: flex; align-items: center; gap: 7px; }
        .fri-clear-btn.hidden { display: none; }

        /* ===== Native Android Class & Group List Rows ===== */
        .cls-icon-grid { display: flex; flex-direction: column; gap: 10px; padding: 2px 0; }
        .cls-icon-btn {
            display: flex;
            flex-direction: row;
            align-items: center;
            gap: 14px;
            width: 100%;
            min-height: 60px;
            background: var(--apk-surface);
            border: 1px solid var(--apk-border);
            border-radius: 16px;
            padding: 10px 14px;
            cursor: pointer;
            transition: background 0.15s var(--apk-ease), transform 0.15s var(--apk-ease), border-color 0.15s var(--apk-ease);
        }
        .cls-icon-btn:active { background: var(--apk-surface-2); transform: scale(0.985); border-color: rgba(99, 102, 241, 0.35); }
        .cls-icon-circle {
            width: 40px;
            height: 40px;
            flex-shrink: 0;
            border-radius: 12px;
            background: rgba(99, 102, 241, 0.16);
            color: #a5b4fc;
            font-size: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(129, 140, 248, 0.25);
        }
        .cls-icon-label { font-size: 0.95rem; font-weight: 600; color: #f1f5f9; letter-spacing: -0.01em; }
        .cls-icon-arrow { margin-left: auto; color: #64748b; flex-shrink: 0; }

        /* ===== Snackbar App Toast ===== */
        #app-toast {
            position: fixed;
            bottom: calc(84px + env(safe-area-inset-bottom));
            left: 50%;
            transform: translateX(-50%) translateY(6px);
            background: #1e293b;
            color: #f8fafc;
            padding: 11px 18px;
            border-radius: 14px;
            font-weight: 600;
            font-size: 0.88rem;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.2s var(--apk-ease), transform 0.2s var(--apk-ease), visibility 0.2s;
            z-index: 1000010;
            border: 1px solid var(--apk-border-strong);
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
            pointer-events: none;
            text-align: center;
            max-width: 90vw;
        }
        #app-toast.show { opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0); }

        /* ===== ID Card Fallback Design (used when idfront/idback.png are missing) ===== */
        .id-tpl-card.no-template { background: linear-gradient(180deg, #ffffff 0%, #eef2ff 100%); aspect-ratio: 1.6/1; }
        .id-tpl-card.no-template::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 6px; background: linear-gradient(90deg, #1e3a8a, #4f46e5, #9333ea); }

        /* Attendance Table Dark Structure */
        .att-table-container { width: 100%; overflow: auto; max-height: 64vh; background: #0c121d; border-radius: 18px; border: 1px solid var(--apk-border); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3); }
        .att-table { width: max-content; min-width: 100%; border-collapse: collapse; color: #e2e8f0; table-layout: fixed; background: transparent; }
        .att-table th, .att-table td { padding: 11px 9px; text-align: center; border-bottom: 1px solid rgba(255, 255, 255, 0.07); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 0.86rem; }
        .att-table th { background: #111827; position: sticky; top: 0; font-weight: 700; color: #cbd5e1; border-bottom: 1px solid rgba(255, 255, 255, 0.14); z-index: 50; }
        .att-table th:nth-child(1), .att-table td:nth-child(1) { width: 40px; }
        .att-table th:nth-child(2), .att-table td:nth-child(2) { width: 180px; text-align: left; padding-left: 14px; position: sticky; left: 0; background-color: rgba(15, 22, 35, 0.96); backdrop-filter: blur(8px); z-index: 40; border-right: 1px solid rgba(255, 255, 255, 0.12); }
        .att-table th:nth-child(2) { background-color: #111827; z-index: 60; }
        .att-table th:nth-child(3), .att-table td:nth-child(3) { width: 60px; }
        .att-table th:nth-child(30), .att-table td:nth-child(30) { width: 50px; font-weight: 700; color: #a5b4fc; }
        .att-table th:nth-child(31), .att-table td:nth-child(31) { width: 50px; font-weight: 700; color: #a5b4fc; }
        .att-table tr:hover { background: rgba(255, 255, 255, 0.03); }
        .att-table td.att-mark-cell { cursor: pointer; min-width: 42px; }
        .att-table td.att-mark-cell:active { background: rgba(99, 102, 241, 0.22); }

        .class-choice {
            min-height: 44px;
            border: 1px solid var(--apk-border-strong);
            border-radius: 12px;
            background: #131b2b;
            color: #f1f5f9;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.14s var(--apk-ease), border-color 0.14s var(--apk-ease), transform 0.12s var(--apk-ease);
        }
        .class-choice:active, .class-choice:focus { background: #4f46e5; border-color: #818cf8; outline: none; transform: scale(0.97); }

        /* Camera Scanner Style */
        #camera-modal { position: fixed; inset: 0; background: #000; z-index: 1200; display: none; flex-direction: column; }
        #camera-modal.active { display: flex; }
        #camera-feed { flex: 1; width: 100%; height: 100%; object-fit: cover; }
        .cam-close-btn {
            position: absolute;
            top: calc(18px + env(safe-area-inset-top));
            right: 18px;
            width: 48px;
            height: 48px;
            background: rgba(15, 23, 42, 0.65);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            color: #fff;
            border: 1px solid rgba(255, 255, 255, 0.24);
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            z-index: 10;
            transition: transform 0.16s var(--apk-ease), background 0.16s;
        }
        .cam-action-btn {
            width: 64px;
            height: 64px;
            background: rgba(15, 23, 42, 0.68);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            color: #fff;
            border: 1px solid rgba(255, 255, 255, 0.26);
            border-radius: 50%;
            font-size: 22px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
            transition: transform 0.16s var(--apk-ease), background 0.16s;
        }
        .cam-action-btn:active, .cam-close-btn:active { transform: scale(0.92); background: rgba(99, 102, 241, 0.45); }
        #cam-toast { position: absolute; top: 42%; left: 50%; transform: translateX(-50%); background: rgba(15, 22, 35, 0.94); color: #fff; padding: 14px 26px; border-radius: 16px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6); font-size: 1rem; font-weight: 600; opacity: 0; visibility: hidden; transition: 0.25s; text-align: center; pointer-events: none; z-index: 20; border: 1px solid rgba(255, 255, 255, 0.14); max-width: 90vw; }
        #cam-toast.show { opacity: 1; visibility: visible; }

        /* ===== ID template cards — FIXED design sizes, never reflow. ===== */
        .id-tpl-card { position: relative; width: 368px; height: 230px; max-width: none; flex-shrink: 0; overflow: hidden; }
        .id-tpl-card > img { width: 100% !important; height: 100% !important; object-fit: cover; display: block; }
        .id-display-holder { position: relative; width: 100%; display: flex; justify-content: center; overflow: hidden; padding: 3px; }
        .id-display-viewport { position: relative; flex: none; overflow: hidden; touch-action: pan-y; transform-origin: top center; will-change: transform; }
        .id-display-stack { display: flex; flex-direction: row; align-items: center; justify-content: flex-start; transform: translateX(0); transition: transform .24s ease; will-change: transform; }
        .id-page-indicator { font-size: 11px; color: #94a3b8; text-align: center; margin-top: 6px; letter-spacing: 0.08em; font-weight: 700; }

        /* ID Preview overlay (display before download) */
        #id-preview-overlay { position: fixed; inset: 0; z-index: 210; display: none; align-items: center; justify-content: center; background: rgba(4, 7, 14, 0.88); overflow: hidden; }
        #id-preview-overlay.active { display: flex; }
        #id-preview-overlay .overlay-bg { position: absolute; inset: 0; background: rgba(4, 7, 14, 0.88); animation: idpFade 0.25s ease-out both; }
        @keyframes idpFade { from { opacity: 0; } to { opacity: 1; } }
        .idp-content { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 16px; width: 100%; max-width: 92vw; animation: popIn 0.22s var(--apk-ease) both; }
        .idp-cards-holder { position: relative; width: 100%; display: flex; justify-content: center; }
        .idp-scale-wrap { display: flex; flex-direction: column; gap: 14px; transform-origin: top center; will-change: transform; }
        .idp-actions { display: flex; gap: 12px; }
        .idp-btn { padding: 11px 20px; border-radius: 12px; border: 1px solid var(--apk-border-strong); background: #151e2e; color: #f8fafc; font-size: 0.88rem; font-weight: 600; cursor: pointer; transition: transform 0.16s var(--apk-ease); display: flex; align-items: center; gap: 8px; }
        .idp-btn:active { transform: scale(0.96); }
        .idp-btn-next { background: linear-gradient(135deg, #d4a03c, #b8882e); border-color: #d4a03c; color: #fff; }

        #updated-records-modal.fri-modal { padding: 0!important; align-items: stretch!important; justify-content: stretch!important; background: #080c14!important; }
        #updated-records-modal .fri-modal-content { width: 100%!important; max-width: none!important; height: 100dvh!important; max-height: 100dvh!important; border-radius: 0!important; margin: 0!important; padding: 18px!important; overflow-y: auto!important; box-sizing: border-box; }
        .id-layout-settings { width: 100%; margin-top: 12px; border: 1px solid var(--apk-border); border-radius: 16px; background: #0b111d; padding: 12px 14px; }
        .id-layout-settings summary { cursor: pointer; font-weight: 600; font-size: 0.88rem; color: #f1f5f9; list-style: none; display: flex; align-items: center; justify-content: space-between; }
        .id-layout-settings summary::-webkit-details-marker { display: none; }
        .id-layout-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
        .id-layout-field { min-width: 0; }
        .id-layout-field label { display: block; font-size: 11px; color: #94a3b8; margin-bottom: 4px; overflow-wrap: anywhere; }
        .id-layout-field input { width: 100%; min-width: 0; background: #080c14; border: 1px solid var(--apk-border-strong); border-radius: 10px; padding: 8px 10px; color: #fff; font-size: 13px; }
        @media(max-width:420px) { .id-layout-fields { grid-template-columns: 1fr; } }
        .validation-placeholder::placeholder { color: #ef4444 !important; opacity: 1; }

        /* ===== Native APK Lock / Login Screen ===== */
        #fh-auth-overlay {
            position: fixed;
            inset: 0;
            z-index: 1000000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(5, 8, 16, 0.92);
            background-image: radial-gradient(ellipse 80% 45% at 50% 18%, rgba(79, 70, 229, 0.22), transparent 70%);
            backdrop-filter: blur(14px);
        }
        #fh-auth-overlay.active { display: flex; }
        #fh-auth-card {
            width: min(100%, 356px);
            padding: 26px 22px 22px;
            border: 1px solid var(--apk-border-strong);
            border-radius: 26px;
            background: linear-gradient(180deg, #131c2e 0%, #0d1422 100%);
            box-shadow: 0 28px 80px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        }
        #fh-auth-card input {
            width: 100%;
            min-height: 48px;
            box-sizing: border-box;
            margin-top: 8px;
            padding: 12px 14px;
            border-radius: 14px;
            border: 1px solid var(--apk-border-strong);
            background: #080d17;
            color: #fff;
            font-size: 14px;
            outline: none;
            transition: border-color 0.15s var(--apk-ease), box-shadow 0.15s var(--apk-ease);
        }
        #fh-auth-card input:focus { border-color: #818cf8; box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.2); }
        #fh-auth-card .fh-pw-wrap { position: relative; margin-top: 8px; }
        #fh-auth-card .fh-pw-wrap input { margin-top: 0; padding-right: 48px; }
        #fh-auth-card input.fh-pw-masked { -webkit-text-security: disc; text-security: disc; }
        #fh-auth-card .fh-pw-eye {
            position: absolute; right: 6px; top: 50%; transform: translateY(-50%);
            width: 36px; height: 36px; border: 0; border-radius: 10px;
            background: transparent; color: #94a3b8; cursor: pointer;
            display: grid; place-items: center; font-size: 15px;
            transition: color 0.15s, background 0.15s;
        }
        #fh-auth-card .fh-pw-eye:hover, #fh-auth-card .fh-pw-eye:active { color: #e2e8f0; background: rgba(255, 255, 255, 0.08); }
        #fh-auth-submit {
            width: 100%;
            min-height: 48px;
            margin-top: 16px;
            padding: 12px;
            border: 0;
            border-radius: 14px;
            background: linear-gradient(135deg, #4f46e5, #6366f1);
            color: #fff;
            font-size: 14px;
            font-weight: 700;
            letter-spacing: 0.01em;
            cursor: pointer;
            box-shadow: 0 8px 22px rgba(79, 70, 229, 0.36);
            transition: transform 0.14s var(--apk-ease), filter 0.14s;
        }
        #fh-auth-submit:active { transform: scale(0.98); filter: brightness(1.06); }
        #fh-auth-error { min-height: 18px; margin-top: 10px; color: #fca5a5; font-size: 12px; line-height: 1.4; text-align: center; }
        #fh-auth-overlay.auth-loading #fh-auth-submit { opacity: 0.65; pointer-events: none; }
</style>

<script src="/_aistudio-iframe.js?v=b4dec409"></script></head>
<body>
    <div id="fh-auth-overlay" class="active" role="dialog" aria-modal="true" aria-label="Log In">
      <form id="fh-auth-card" action="javascript:void(0);" autocomplete="off" novalidate data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other">
        <div style="width:52px;height:52px;margin:0 auto 18px;border-radius:16px;display:grid;place-items:center;background:rgba(99,102,241,0.16);border:1px solid rgba(129,140,248,0.28);color:#a5b4fc;font-size:21px"><i class="fa-solid fa-shield-halved"></i></div>
        <div class="fh-pw-wrap">
          <input id="fh-auth-password" class="fh-pw-masked" type="text" name="fh_access_code" placeholder="Enter password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-form-type="other" required>
          <button id="fh-auth-eye" type="button" class="fh-pw-eye" onclick="toggleAuthPasswordVisibility()" aria-label="Show password" title="Show password"><i class="fa-solid fa-eye"></i></button>
        </div>
        <button id="fh-auth-submit" type="submit">Log In</button>
        <div id="fh-auth-error" aria-live="polite"></div>
      </form>
    </div>

    <div class="flex-1 overflow-y-auto relative w-full no-scrollbar pb-24" id="main-container">
        
        <div id="view-home-root" class="app-view px-4 pt-2 pb-24 bg-transparent"></div>

        <div id="view-class-root" class="app-view hidden px-4 pb-24 bg-transparent">
            <div class="apk-appbar">
                <button type="button" onclick="showView('home-root')" class="apk-back-btn" aria-label="Back to Home"><i class="fa-solid fa-arrow-left text-sm"></i></button>
                <h2 class="apk-appbar-title">Classes</h2>
            </div>
            <div class="cls-icon-grid" id="class-buttons-container"></div>
        </div>

        <div id="view-class-list" class="app-view hidden px-4 pb-24 bg-transparent">
            <div class="apk-appbar">
                <button type="button" onclick="showView('class-root')" class="apk-back-btn" aria-label="Back to Classes">
                    <i class="fa-solid fa-arrow-left text-sm"></i>
                </button>
                <h2 id="class-list-title" class="apk-appbar-title">Class</h2>
            </div>
            <div id="class-students-container" class="space-y-2.5"></div>
        </div>

        <div id="view-student-detail" class="app-view hidden px-2 pb-24 bg-transparent">
            <div class="apk-appbar edge-tight">
                <button type="button" onclick="backFromStudentDetail()" class="apk-back-btn" aria-label="Back">
                    <i class="fa-solid fa-arrow-left text-sm"></i>
                </button>
                <h2 class="apk-appbar-title">Student ID</h2>
            </div>
            <div id="student-id-card" class="apk-surface p-4 flex flex-col items-center"></div>
        </div>

        <!-- TAB 2: ATTENDANCE VIEWS -->
        <div id="view-attendance-root" class="app-view hidden px-4 pb-24 bg-transparent">
            <div class="apk-appbar">
                <button type="button" onclick="showView('home-root')" class="apk-back-btn" aria-label="Back to Home"><i class="fa-solid fa-arrow-left text-sm"></i></button>
                <h2 class="apk-appbar-title">Attendance</h2>
            </div>
            <div id="attendance-mode-actions" class="grid grid-cols-2 gap-3 mb-4">
                <button type="button" onclick="selectAttendanceMode('mark')" class="rounded-2xl border border-indigo-400/30 bg-[#121a2d] hover:border-indigo-400/60 p-4 text-left text-white active:scale-[0.98] transition-all shadow-md">
                    <div class="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center mb-3"><i class="fa-solid fa-pen-to-square text-lg"></i></div>
                    <span class="block text-sm font-bold leading-snug">Enter Student Mark</span>
                </button>
                <button type="button" onclick="selectAttendanceMode('attendance')" class="rounded-2xl border border-emerald-400/25 bg-[#111c26] hover:border-emerald-400/50 p-4 text-left text-white active:scale-[0.98] transition-all shadow-md">
                    <div class="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center mb-3"><i class="fa-solid fa-clipboard-check text-lg"></i></div>
                    <span class="block text-sm font-bold leading-snug">Attendance</span>
                </button>
                <button type="button" onclick="openDirectAttendanceClass(9)" class="rounded-2xl border border-emerald-400/20 bg-[#0f1a24] hover:border-emerald-400/50 p-4 text-left text-white active:scale-[0.98] transition-all shadow-md">
                    <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 flex items-center justify-center mb-3"><i class="fa-solid fa-users text-base"></i></div>
                    <span class="block text-sm font-bold">የወጣቶች</span>
                </button>
                <button type="button" onclick="openDirectAttendanceClass(10)" class="rounded-2xl border border-emerald-400/20 bg-[#0f1a24] hover:border-emerald-400/50 p-4 text-left text-white active:scale-[0.98] transition-all shadow-md">
                    <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 flex items-center justify-center mb-3"><i class="fa-solid fa-users text-base"></i></div>
                    <span class="block text-sm font-bold">ማእከላዊያን</span>
                </button>
                <button type="button" onclick="openDirectAttendanceClass(11)" class="col-span-2 rounded-2xl border border-emerald-400/20 bg-[#0f1a24] hover:border-emerald-400/50 p-4 flex items-center gap-3.5 text-left text-white active:scale-[0.98] transition-all shadow-md">
                    <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 flex items-center justify-center shrink-0"><i class="fa-solid fa-users text-base"></i></div>
                    <span class="block text-sm font-bold">ታዳጊ</span>
                </button>
            </div>
            <div id="attendance-class-picker" class="hidden">
                <div class="cls-icon-grid" id="attendance-buttons-container"></div>
            </div>
        </div>

        <div id="view-attendance-list" class="app-view hidden px-4 pb-24 bg-transparent">
            <div class="apk-appbar">
                <button type="button" onclick="showView('attendance-root')" class="apk-back-btn" aria-label="Back">
                    <i class="fa-solid fa-arrow-left text-sm"></i>
                </button>
                <h2 id="attendance-list-title" class="apk-appbar-title">Attendance</h2>
                <div id="att-countdown" class="att-countdown"><span id="att-countdown-num">1:00</span><span class="att-countdown-min">left</span></div>
            </div>
            <div class="att-toolbar">
                <div class="fri-btn-col" id="att-scan-col">
                    <button class="fri-btn" id="att-scan-btn" onclick="onScanBtnClick()"><i class="fa-solid fa-qrcode"></i></button>
                    <span class="fri-btn-label" id="att-scan-label">Scan</span>
                </div>
                <div class="fri-btn-col">
                    <button class="fri-btn" onclick="openHistoryModal()"><i class="fa-solid fa-clock-rotate-left"></i></button>
                    <span class="fri-btn-label">History</span>
                </div>
                <div class="fri-btn-col">
                    <button class="fri-btn" onclick="openExportModal('live')"><i class="fa-solid fa-download"></i></button>
                    <span class="fri-btn-label">Download</span>
                </div>
                <div class="fri-btn-col">
                    <button class="fri-btn" onclick="onArchiveClick()"><i class="fa-solid fa-box-archive"></i></button>
                    <span class="fri-btn-label">Archive</span>
                </div>
                <div class="fri-btn-col" id="updated-mark-col">
                    <button class="fri-btn" onclick="openUpdatedRecords('mark')"><i class="fa-solid fa-pen-to-square"></i></button>
                    <span class="fri-btn-label">Updated Mark</span>
                </div>
                <div class="fri-btn-col hidden" id="updated-attendance-col">
                    <button class="fri-btn" onclick="openUpdatedRecords('attendance')" aria-label="Updated Attendance"><i class="fa-solid fa-user-check"></i></button>
                    <span class="fri-btn-label">Updated</span>
                </div>
                <div class="fri-btn-col" id="att-time-change-col" style="position:relative">
                    <button class="fri-btn small" type="button" onclick="toggleAttendanceTimePopup(event)" aria-label="Change attendance time"><i class="fa-solid fa-stopwatch"></i></button>
                    <span class="fri-btn-label">Time</span>
                    <div id="att-time-popup" class="hidden" style="position:absolute;right:0;top:52px;z-index:180;min-width:148px;padding:8px;background:#111827;border:1px solid rgba(255,255,255,0.14);border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.55)">
                        <div class="text-xs text-slate-400 font-semibold px-2 py-1 mb-1" id="att-time-popup-title">Class time</div>
                        <button type="button" onclick="setAttendanceClassDuration(3600)" class="w-full text-left text-sm text-white px-3 py-2 rounded-xl hover:bg-indigo-600/80">1 hour</button>
                        <button type="button" onclick="setAttendanceClassDuration(7200)" class="w-full text-left text-sm text-white px-3 py-2 rounded-xl hover:bg-indigo-600/80">2 hours</button>
                    </div>
                </div>
            </div>
            <p id="attendance-mark-hint" class="hidden"></p>
            <div class="att-table-container">
                <table class="att-table">
                    <thead>
                        <tr>
                            <th>#</th><th>Full Name</th><th>Gender</th>
                            <th>M1</th><th>M2</th><th>M3</th><th>M4</th><th>M5</th><th>M6</th><th>M7</th><th>M8</th><th>M9</th><th>M10</th>
                            <th>M11</th><th>M12</th><th>M13</th><th>M14</th><th>M15</th><th>M16</th><th>M17</th><th>M18</th><th>M19</th><th>M20</th>
                            <th>M21</th><th>M22</th><th>M23</th><th>M24</th><th>M25</th><th>M26</th>
                            <th>TM</th><th>%</th>
                        </tr>
                    </thead>
                    <tbody id="attendance-table-body"></tbody>
                </table>
            </div>
        </div>

        <!-- TAB 3: NEW REGISTRATION FORM -->
        <div id="view-new-root" class="app-view hidden px-4 pb-24 bg-transparent">
            <div class="apk-appbar justify-between">
                <div class="flex items-center gap-2.5 min-w-0">
                    <button type="button" onclick="showView('home-root')" class="apk-back-btn" aria-label="Back to Home"><i class="fa-solid fa-arrow-left text-sm"></i></button>
                    <h2 class="apk-appbar-title">Register</h2>
                </div>
                <button id="edit-cancel-btn" onclick="cancelEditStudent()" class="hidden bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-semibold px-3.5 py-2 rounded-xl">Cancel</button>
            </div>
            <div id="form-step-1" class="space-y-3.5 fade-in apk-surface p-4">
                <div class="space-y-1.5 mb-2">
                    <div class="flex items-center justify-between"><span class="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Step 1 of 2</span></div>
                    <div class="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden"><div class="h-full w-1/2 bg-indigo-500 rounded-full"></div></div>
                </div>
                <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Church Name</label><input type="text" id="inp-church" value="Fre Haymanot" placeholder="" class="apk-input"></div>
                <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Christ Name</label><input type="text" id="inp-christ" placeholder="" class="apk-input"></div>
                <div class="grid grid-cols-2 gap-3">
                    <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">First Name</label><input type="text" id="inp-first" placeholder="" autocomplete="given-name" class="apk-input"><p id="first-name-error" class="hidden mt-1 text-xs text-red-400" aria-live="polite"></p></div>
                    <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Last Name</label><input type="text" id="inp-last" placeholder="" autocomplete="family-name" class="apk-input"><p id="last-name-error" class="hidden mt-1 text-xs text-red-400" aria-live="polite"></p></div>
                </div>
                <button onclick="goToStep(2)" class="w-full min-h-[48px] bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-2xl mt-4 active:scale-[0.98] shadow-lg shadow-indigo-600/25 transition-all">Next</button>
            </div>
            <div id="form-step-2" class="space-y-3.5 hidden fade-in apk-surface p-4">
                <div class="space-y-1.5 mb-2">
                    <div class="flex items-center justify-between"><span class="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Step 2 of 2</span></div>
                    <div class="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden"><div class="h-full w-full bg-indigo-500 rounded-full"></div></div>
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Age</label><input type="number" id="inp-age" placeholder="" class="apk-input"></div>
                    <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Sex</label>
                        <div class="relative"><input type="text" id="inp-sex" readonly autocomplete="off" placeholder="" onclick="toggleSexPicker(event)" class="apk-input cursor-pointer">
                        <div id="sex-picker" class="hidden absolute z-50 left-0 right-0 top-full mt-2 p-2 rounded-2xl border border-white/15 bg-[#111827] shadow-2xl grid grid-cols-2 gap-2"><button type="button" onclick="chooseSex('Male',event)" class="class-choice">Male</button><button type="button" onclick="chooseSex('Female',event)" class="class-choice">Female</button></div></div></div>
                </div>
                <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Phone Number</label><input type="tel" id="inp-phone" placeholder="" class="apk-input"></div>
                <div class="grid grid-cols-2 gap-3">
                    <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Emergency Name</label><input type="text" id="inp-emer-name" placeholder="" class="apk-input"></div>
                    <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Emer. Phone</label><input type="tel" id="inp-emer-phone" placeholder="" class="apk-input"></div>
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-300 mb-1.5">Profile Picture</label>
                    <div class="flex gap-2.5">
                        <button type="button" onclick="document.getElementById('inp-file').click()" class="flex-1 min-h-[46px] py-2.5 px-3 bg-[#131b2b] text-slate-200 text-sm font-semibold rounded-xl border border-white/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"><i class="fa-solid fa-image text-indigo-400"></i> Choose File</button>
                        <button type="button" onclick="document.getElementById('inp-camera').click()" class="flex-1 min-h-[46px] py-2.5 px-3 bg-[#131b2b] text-slate-200 text-sm font-semibold rounded-xl border border-white/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"><i class="fa-solid fa-camera text-indigo-400"></i> Camera</button>
                    </div>
                    <input type="file" id="inp-file" accept="image/*" class="hidden" onchange="handleImageSelect(event)">
                    <input type="file" id="inp-camera" accept="image/*" capture="environment" class="hidden" onchange="handleImageSelect(event)">
                    <div id="img-preview-box" class="mt-3 hidden justify-center w-full h-32 bg-[#0b111d] rounded-2xl overflow-hidden border border-white/10"><img id="img-preview" src="" class="h-full object-cover"></div>
                </div>
                <div><label class="block text-xs font-semibold text-slate-300 mb-1.5">Class</label>
                    <div class="relative"><input type="text" id="inp-class" readonly autocomplete="off" placeholder="" onclick="toggleClassPicker(event)" class="apk-input cursor-pointer">
                    <div id="class-picker" class="hidden absolute z-50 left-0 right-0 top-full mt-2 p-2 rounded-2xl border border-white/15 bg-[#111827] shadow-2xl grid grid-cols-4 gap-2"><button type="button" onclick="chooseClass(1,event)" class="class-choice">1</button><button type="button" onclick="chooseClass(2,event)" class="class-choice">2</button><button type="button" onclick="chooseClass(3,event)" class="class-choice">3</button><button type="button" onclick="chooseClass(4,event)" class="class-choice">4</button><button type="button" onclick="chooseClass(5,event)" class="class-choice">5</button><button type="button" onclick="chooseClass(6,event)" class="class-choice">6</button><button type="button" onclick="chooseClass(7,event)" class="class-choice">7</button><button type="button" onclick="chooseClass(8,event)" class="class-choice">8</button></div></div></div>
                <div><div id="attendance-group-picker" class="grid grid-cols-3 gap-2"><button type="button" data-group="ታዳጊ" onclick="chooseAttendanceGroup('ታዳጊ',event)" class="class-choice">ታዳጊ</button><button type="button" data-group="ማእከላዊያን" onclick="chooseAttendanceGroup('ማእከላዊያን',event)" class="class-choice">ማእከላዊያን</button><button type="button" data-group="የወጣቶች" onclick="chooseAttendanceGroup('የወጣቶች',event)" class="class-choice">የወጣቶች</button></div><p id="attendance-group-error" class="hidden text-xs text-red-400 mt-1" aria-live="polite"></p></div>
                <div class="flex gap-2.5 pt-2">
                    <button onclick="goToStep(1)" class="w-1/3 min-h-[48px] bg-[#1e293b] text-white font-semibold py-3.5 rounded-2xl border border-white/10 active:scale-[0.98] transition-all">Back</button>
                    <button type="button" onclick="finishRegistration()" class="w-2/3 min-h-[48px] bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-2xl active:scale-[0.98] shadow-lg shadow-indigo-600/25 transition-all">Finish</button>
                </div>
            </div>
        </div>

        <div id="view-settings" class="app-view hidden px-4 pb-24 bg-transparent">
            <div class="apk-appbar">
                <button type="button" onclick="closeSettingsPage(true)" class="apk-back-btn" aria-label="Back">
                    <i class="fa-solid fa-arrow-left text-sm"></i>
                </button>
                <h2 class="apk-appbar-title">Settings</h2>
            </div>
            <div class="space-y-3.5 max-w-md mx-auto">
                <div class="apk-surface p-3">
                    <button id="settings-clear-cache-btn" type="button" onclick="toggleDataUsagePanel()" class="w-full min-h-[50px] px-2.5 py-2 rounded-xl hover:bg-white/[0.04] active:scale-[0.99] flex items-center gap-3 text-left transition-all">
                        <span class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 text-amber-400 flex items-center justify-center shrink-0"><i class="fa-solid fa-database text-base"></i></span>
                        <span class="text-base font-semibold text-white flex-1">Data Usage</span>
                        <i id="settings-data-usage-chevron" class="fa-solid fa-chevron-right text-xs text-slate-400 transition-transform"></i>
                    </button>
                    <div id="settings-clear-confirm-box" class="hidden mt-2.5 pt-2.5 border-t border-white/[0.08] space-y-2">
                        <button id="settings-clear-file-btn" type="button" onclick="promptDataUsageAction('file')" class="w-full min-h-[46px] py-2.5 px-3.5 rounded-xl bg-[#131b2b] hover:bg-[#1a2538] border border-white/10 active:scale-[0.99] text-slate-100 font-semibold text-sm flex items-center gap-3 transition-all">
                            <i class="fa-solid fa-file-circle-xmark text-amber-400 w-4 text-center"></i>
                            <span>Clear File</span>
                        </button>
                        <button id="settings-clear-password-btn" type="button" onclick="promptDataUsageAction('password')" class="w-full min-h-[46px] py-2.5 px-3.5 rounded-xl bg-[#131b2b] hover:bg-[#1a2538] border border-white/10 active:scale-[0.99] text-slate-100 font-semibold text-sm flex items-center gap-3 transition-all">
                            <i class="fa-solid fa-key text-indigo-400 w-4 text-center"></i>
                            <span>Clear Password</span>
                        </button>
                        <button id="settings-clear-all-btn" type="button" onclick="promptDataUsageAction('all')" class="w-full min-h-[46px] py-2.5 px-3.5 rounded-xl bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 active:scale-[0.99] text-red-300 font-semibold text-sm flex items-center gap-3 transition-all">
                            <i class="fa-solid fa-trash-can text-red-400 w-4 text-center"></i>
                            <span>Clear All</span>
                        </button>
                        <div id="settings-data-usage-confirm" class="hidden p-3 rounded-xl bg-[#0b111d] border border-amber-500/35">
                            <p id="settings-data-usage-confirm-text" class="text-xs text-slate-200 mb-2.5 font-medium"></p>
                            <div class="flex gap-2.5">
                                <button id="settings-clear-cancel-btn" type="button" onclick="cancelDataUsageConfirm()" class="flex-1 min-h-[40px] py-2 px-3 rounded-xl bg-[#1e293b] hover:bg-slate-700 text-slate-100 font-semibold text-sm transition-colors">Cancel</button>
                                <button id="settings-clear-confirm-btn" type="button" onclick="executeDataUsageAction()" class="flex-1 min-h-[40px] py-2 px-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-colors">Clear</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="settings-install-card" class="apk-surface p-3">
                    <button id="settings-install-app-btn" type="button" onclick="window.fhTriggerInstall && window.fhTriggerInstall()" class="w-full min-h-[50px] px-2.5 py-2 rounded-xl hover:bg-white/[0.04] active:scale-[0.99] flex items-center gap-3 text-left transition-all">
                        <span class="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/25 text-indigo-400 flex items-center justify-center shrink-0"><i class="fa-solid fa-download text-base"></i></span>
                        <span class="text-base font-semibold text-white flex-1">Install App</span>
                        <i class="fa-solid fa-chevron-right text-xs text-slate-400"></i>
                    </button>
                </div>

                <div class="apk-surface p-5">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/25 text-red-400 flex items-center justify-center shrink-0"><i class="fa-solid fa-user-shield text-sm"></i></div>
                        <h3 class="text-base font-bold text-white">Account</h3>
                    </div>
                    <button id="settings-logout-btn" type="button" onclick="logoutApp()" class="w-full min-h-[46px] py-3 px-4 rounded-xl bg-red-700 hover:bg-red-600 active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        <span>Log Out</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <div id="camera-modal">
        <video id="camera-feed" autoplay playsinline muted></video>
        <canvas id="camera-canvas" style="display:none"></canvas>
        <button type="button" class="cam-close-btn" onclick="closeCam()" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
        <div style="position:absolute;bottom:calc(24px + env(safe-area-inset-bottom));left:0;right:0;display:flex;justify-content:center;gap:40px;z-index:10;">
            <button type="button" class="cam-action-btn" onclick="document.getElementById('qr-hidden-input').click()" title="Upload QR Image" aria-label="Attach QR Image"><i class="fa-solid fa-paperclip"></i></button>
        </div>
        <div id="cam-toast"></div>
    </div>
    <input type="file" id="qr-hidden-input" accept="image/*" style="display:none">
    <img id="process-image" alt="" style="display:none">

    <div id="customModal" class="fixed inset-0 bg-black/75 backdrop-blur-md hidden items-center justify-center p-4 z-50 transition-opacity">
        <div class="bg-[#111827] rounded-3xl max-w-sm w-full p-6 shadow-2xl transform scale-95 transition-transform duration-200 border border-white/15" id="modalContent">
            <div id="modalTitle" class="text-indigo-400 font-bold text-lg mb-2 flex items-center space-x-2"><span>Notice</span></div>
            <p id="modalMessage" class="text-slate-300 text-sm leading-relaxed mb-6">Message content goes here.</p>
            <button onclick="hideModal()" class="w-full min-h-[46px] bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-2xl transition duration-150 active:scale-[0.98]">OK</button>
        </div>
    </div>

    <!-- ID Preview (display before download) — reference-page structure, zoom-stable -->
    <div id="id-preview-overlay">
        <div class="overlay-bg" onclick="closeIDPreview()"></div>
        <div class="idp-content">
            <div class="idp-cards-holder" id="idp-cards-holder">
                <div class="idp-scale-wrap" id="id-preview-stage"></div>
            </div>
            <div class="idp-actions" id="idp-actions-row">
                <button class="idp-btn idp-btn-close" onclick="closeIDPreview()"><i class="fa-solid fa-xmark"></i> Close</button>
                <button class="idp-btn idp-btn-next" onclick="nextIDPreview()"><i class="fa-solid fa-arrow-right"></i> Next</button>
            </div>
        </div>
    </div>

    <!-- Friday-style: App Toast -->
    <div id="app-toast"></div>

    <!-- Friday-style: Confirm Modal -->
    <div id="confirm-modal" class="fri-modal" style="z-index:320">
        <div class="fri-modal-box" style="max-width:360px;text-align:center">
            <h3 id="confirm-title" style="margin-bottom:10px">Confirm</h3>
            <p id="confirm-msg" style="color:#d1d5db;font-size:.92rem;line-height:1.5"></p>
            <div class="fri-modal-btns">
                <button id="confirm-no" class="fri-modal-btn fri-btn-cancel">No</button>
                <button id="confirm-yes" class="fri-modal-btn fri-btn-primary">Yes</button>
            </div>
        </div>
    </div>

    <!-- Friday-style: Archive Title Modal -->
    <div id="archive-title-modal" class="fri-modal" style="z-index:300">
        <div class="fri-modal-box" style="max-width:360px">
            <h3>Save History</h3>
            <input type="text" id="archive-title-input" placeholder="Enter List Title">
            <div class="fri-modal-btns">
                <button id="archive-cancel-btn" class="fri-modal-btn fri-btn-cancel">Cancel</button>
                <button id="archive-save-btn" class="fri-modal-btn fri-btn-primary">Save</button>
            </div>
        </div>
    </div>

    <!-- Friday-style: Export Modal -->
    <div id="export-title-modal" class="fri-modal" style="z-index:300">
        <div class="fri-modal-box" style="max-width:380px">
            <h3 id="export-header">Export Document</h3>
            <div id="export-main-inputs">
                <input type="text" id="doc-page-title" placeholder="Enter Page Title" autocomplete="off">
                <input type="text" id="doc-file-title" placeholder="Enter File Name" autocomplete="off" style="margin-top:10px">
            </div>
            <input type="number" id="doc-percent-filter" placeholder="Min Percentage (e.g. 50)" value="0" min="0" max="100" style="margin-top:10px">
            <div class="fri-modal-btns">
                <button id="export-cancel-btn" class="fri-modal-btn fri-btn-cancel">Cancel</button>
                <button id="export-download-btn" class="fri-modal-btn fri-btn-primary">Download</button>
            </div>
        </div>
    </div>

    <!-- Friday-style: History Modal -->
    <div id="history-modal" class="fri-modal">
        <div class="fri-modal-box" style="width:95%;max-width:760px;height:85vh;display:flex;flex-direction:column;padding:18px">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #333;padding-bottom:10px">
                <button class="fri-clear-btn hidden" id="clear-all-history-btn"><i class="fa-solid fa-trash-can"></i> Clear All</button>
                <span style="color:#e5e7eb;font-weight:600">History</span>
                <button class="fri-x" id="history-close-btn">&times;</button>
            </div>
            <div id="history-list-container" class="history-list"></div>
        </div>
    </div>

    <!-- Friday-style: History View Modal -->
    <div id="history-view-modal" class="fri-modal" style="z-index:250">
        <div class="fri-modal-box" style="width:95%;max-width:900px;height:90vh;padding:0;display:flex;flex-direction:column;overflow:hidden;background:#0b0b0b">
            <div style="padding:14px 18px;background:#111;border-bottom:1px solid #333;display:flex;justify-content:space-between;align-items:center;flex-shrink:0">
                <span id="h-view-title" style="color:#fff;font-weight:600"></span>
                <button class="fri-x" id="history-view-close-btn">&times;</button>
            </div>
            <div id="history-table-container" style="flex:1;overflow:auto"></div>
        </div>
    </div>

    <!-- Native Material 3 Bottom Navigation Bar -->
    <nav id="bottom-nav-bar" aria-label="Main navigation">
        <button id="nav-class" type="button" onclick="switchNavTab('class')" class="apk-nav-item" aria-label="ID">
            <span class="apk-nav-pill"><i class="fa-solid fa-chalkboard-user"></i></span>
            <span class="apk-nav-label">ID</span>
        </button>
        <button id="nav-attendance" type="button" onclick="switchNavTab('attendance')" class="apk-nav-item" aria-label="Marks">
            <span class="apk-nav-pill"><i class="fa-solid fa-clipboard-check"></i></span>
            <span class="apk-nav-label">Marks</span>
        </button>
        <button id="nav-new" type="button" onclick="switchNavTab('new')" class="apk-nav-item" aria-label="Register">
            <span class="apk-nav-pill"><i class="fa-solid fa-user-plus"></i></span>
            <span class="apk-nav-label">Register</span>
        </button>
        <button id="nav-settings" type="button" onclick="switchNavTab('settings')" aria-label="Settings" title="Settings" class="apk-nav-item">
            <span class="apk-nav-pill"><i class="fa-solid fa-gear"></i></span>
            <span class="apk-nav-label">Settings</span>
        </button>
    </nav>

    <script>
        // ============================================================
        //   3.png LOGO POSITION CONTROL — THE CONTROL IS HERE (code ውስጥ, ከላይ ፊትለፊት)
        //   3.png is placed in TWO spots: above Full Name (front card, mini size)
        //   and in the CENTER of the QR code (with a transparent quiet gap around it).
        //     dx : RIGHT = + number   |   LEFT = − number
        //     dy : DOWN  = + number   |   UP   = − number
        //     size : logo size in px
        //   Example: front: { size: 28, dx: -6, dy: 10 }  →  logo 6px LEFT, 10px DOWN.
        //   Edit the numbers below and save the file — that is the whole control.
        // ============================================================
        const ID_LOGO_DEFAULTS = {
            front: { size: 34, dx: 0, dy: 0, left: 0, right: 0, up: 0, down: 0 }, // above Full Name
            qr:    { size: 48, dx: 0, dy: 0 } // inside QR center
        };
        // Logo position/size is controlled independently inside ID_LAYOUT (download) and ID_LAYOUT_preview (page/preview).
        function getLogoPos(mode, layout) {
            const fallback = ID_LOGO_DEFAULTS[mode] || ID_LOGO_DEFAULTS.front;
            const configured = layout && (mode === 'front' ? layout.logoAboveName : layout.qrLogo);
            const pos = Object.assign({}, fallback, configured || {});
            // Directional controls are measured in px: right/down move positive; left/up move negative.
            if (configured && ['left','right','up','down'].some(k => configured[k] !== undefined)) {
                pos.dx = (Number(configured.right) || 0) - (Number(configured.left) || 0);
                pos.dy = (Number(configured.down) || 0) - (Number(configured.up) || 0);
            }
            return pos;
        }
        try { localStorage.removeItem('idLogoPos'); } catch (e) {} // clear any old saved arrow-nudges
        let ID_LOGO_IMG = null;
        // Preload 3.png once (shared by page display, preview and download canvas)
        loadLocalImg('3.png').then(im => {
            ID_LOGO_IMG = im;
            if (typeof currentStudentId !== 'undefined' && currentStudentId) {
                const v = document.getElementById('view-student-detail');
                if (v && !v.classList.contains('hidden')) openStudentDetail(currentStudentId);
            }
        });

        const ID_LAYOUT = {
            churchName: { fontSize: "13px", fontWeight: "800", color: "#1e3a8a", marginTop: "5px", marginBottom: "4px", marginLeft: "0px", marginRight: "0px" },
            classNameText: { fontSize: "11px", fontWeight: "600", color: "#111827", labelColor: "#6b7280", labelWidth: "80px", marginTop: "65px", marginBottom: "0px", marginLeft: "0px", marginRight: "0px" },
            detailsText: { fontSize: "11px", fontWeight: "600", color: "#111827", labelColor: "#6b7280", labelWidth: "80px", marginTop: "65px", marginBottom: "0px", marginLeft: "0px", marginRight: "0px" },
            profilePic: { width: "96px", height: "96px", borderRadius: "50%", border: "1.5px dashed #EdB200", borderWidth: "1.5", borderColor: "#EdB200", borderStyle: "dashed", ringGap: "4px", marginTop: "35px", marginBottom: "0px", marginLeft: "0px", marginRight: "0px" },
            logoAboveName: { size: 39, dx: 0, dy: 0, left: 0, right: 0, up: 0, down: 0 },
            qrLogo: { size: 56, dx: 0, dy: 0, left: 0, right: 0, up: 0, down: 0 },
            qrCode: { width: 204, height: 204, bgColor: "transparent", borderRadius: "0px", padding: "0px", marginTop: "0px", marginBottom: "0px", marginLeft: "0px", marginRight: "0px", dotsColor: "#000000", dotsType: "rounded", cornersSquareColor: "#000000", cornersSquareType: "extra-rounded", cornersDotColor: "#000000", cornersDotType: "dot" },
            emergencyText: { fontSize: "11px", fontWeight: "600", color: "#111827", labelColor: "#6b7280", labelFontSize: "10px", marginTop: "0px", marginBottom: "0px", marginLeft: "-10px", marginRight: "0px" }
        };

        // Independent layout controls for downloaded PNG files.
        // Edit this object without changing the on-screen ID / preview.


        // BEFORE-DOWNLOAD PREVIEW + IN-PAGE DISPLAY layout.
        // Edit this object to change the page/preview only. It does NOT affect PNG downloads.
        const ID_LAYOUT_preview = {
            churchName: { fontSize: "13px", fontWeight: "800", color: "#1e3a8a", marginTop: "0px", marginBottom: "4px", marginLeft: "0px", marginRight: "0px" },
            classNameText: { fontSize: "11px", fontWeight: "600", color: "#111827", labelColor: "#6b7280", labelWidth: "80px", marginTop: "1px", marginBottom: "0px", marginLeft: "-15px", marginRight: "0px" },
            detailsText: { fontSize: "11px", fontWeight: "600", color: "#111827", labelColor: "#6b7280", labelWidth: "80px", marginTop: "1px", marginBottom: "0px", marginLeft: "-15px", marginRight: "0px" },
            profilePic: { width: "96px", height: "96px", borderRadius: "50%", border: "3px #EdB200", borderWidth: "3", borderColor: "#EdB200", borderStyle: "dotted", ringGap: "4px", marginTop: "-45px", marginBottom: "0px", marginLeft: "0px", marginRight: "0px" },
            logoAboveName: { size: 34, dx: 0, dy: 0, left: 8, right: 0, up: 0, down: 0 },
            qrLogo: { size: 48, dx: 0, dy: 0, left: 0, right: 0, up: 0, down: 0 },
            qrCode: { width: 180, height: 180, bgColor: "transparent", borderRadius: "0px", padding: "0px", marginTop: "0px", marginBottom: "0px", marginLeft: "0px", marginRight: "0px", dotsColor: "#000000", dotsType: "rounded", cornersSquareColor: "#000000", cornersSquareType: "extra-rounded", cornersDotColor: "#000000", cornersDotType: "dot" },
            emergencyText: { fontSize: "11px", fontWeight: "600", color: "#111827", labelColor: "#6b7280", labelFontSize: "10px", marginTop: "0px", marginBottom: "0px", marginLeft: "-10px", marginRight: "0px" }
        };

        // ============================================================
        //   STUDENT DETAIL PAGE DISPLAY: one larger card at a time; swipe horizontally for the other side.
        //   Downloaded PNGs use the separate ID_LAYOUT download settings.
        // ============================================================
        const ID_PAGE_K = 0.90;
        function scaleIDLayout(src, k) {
            const out = {};
            Object.keys(src).forEach(sec => {
                out[sec] = {};
                Object.keys(src[sec]).forEach(p => {
                    const v = src[sec][p];
                    if (sec === 'logoAboveName' || sec === 'qrLogo') out[sec][p] = v;
                    else if (typeof v === 'number') out[sec][p] = Math.round(v * k);
                    else if (typeof v === 'string') out[sec][p] = v.replace(/(-?\d+(\.\d+)?)px/g, (m, n) => (Math.round(parseFloat(n) * k * 10) / 10) + 'px');
                    else out[sec][p] = v;
                });
            });
            return out;
        }
        let ID_PAGE_LAYOUT = scaleIDLayout(ID_LAYOUT_preview, ID_PAGE_K);
        const ID_PAGE_W = Math.round(368 * ID_PAGE_K);             // 368
        const ID_PAGE_H = Math.round(230 * ID_PAGE_K);             // 230
        const ID_PAGE_GAP = 0;
        const ID_PAGE_STACK_W = ID_PAGE_W * 2 + ID_PAGE_GAP;
        const ID_PAGE_STACK_H = ID_PAGE_H;

        // ---- Shared ID card HTML builders (page = enlarged ID_LAYOUT_preview, preview = compact ID_LAYOUT_preview) ----
        function idQRData(student) { return `ID: ${student.id}\nName: ${student.firstName} ${student.lastName}\nClass: ${student.className}\nPhone: ${student.phone || 'N/A'}`; }
        function applyQrLogoOffset(svg, logoPos) {
            if (!svg || !logoPos) return;
            const logo = svg.querySelector('image');
            if (!logo) return;
            const dx = Number(logoPos.dx) || 0, dy = Number(logoPos.dy) || 0;
            if (dx || dy) logo.setAttribute('transform', `translate(${dx} ${dy})`);
            else logo.removeAttribute('transform');
        }

        function renderQrInto(containerEl, student, size, layout = ID_LAYOUT) {
            if (!containerEl) return;
            const q = layout.qrCode;
            const LP = getLogoPos('qr', layout);
            const qr = new QRCodeStyling({
                width: size, height: size, type: "svg", data: idQRData(student), image: "3.png",
                dotsOptions: { color: q.dotsColor, type: q.dotsType },
                cornersSquareOptions: { color: q.cornersSquareColor, type: q.cornersSquareType },
                cornersDotOptions: { color: q.cornersDotColor, type: q.cornersDotType },
                backgroundOptions: { color: q.bgColor },
                imageOptions: { crossOrigin: "anonymous", hideBackgroundDots: true, imageSize: Math.min(0.32, Math.max(0.08, LP.size / q.width)), margin: 0 }
            });
            containerEl.innerHTML = "";
            // QRCodeStyling clears a quiet transparent area around 3.png; the logo keeps its alpha channel.
            containerEl.style.position = 'absolute';
            containerEl.style.inset = '0';
            containerEl.style.zIndex = '1';
            containerEl.style.overflow = 'hidden';
            qr.append(containerEl);
            const svg = containerEl.querySelector('svg');
            ensureQrViewBox(svg);
            if (svg) { svg.style.position = 'relative'; svg.style.zIndex = '1'; applyQrLogoOffset(svg, LP); }
            requestAnimationFrame(() => {
                const liveSvg = containerEl.querySelector('svg');
                ensureQrViewBox(liveSvg);
                if (liveSvg) { liveSvg.style.position = 'relative'; liveSvg.style.zIndex = '1'; applyQrLogoOffset(liveSvg, LP); }
            });
        }
        // ID template background images: FRONT uses 1.png, BACK uses 2.png (no other names).
        const ID_TPL_FILES = { front: '1.png', back: '2.png' };
        // Local template loader: try CORS-clean first (needed on http(s) hosting so the
        // canvas stays exportable), then plain (needed for file:// APK assets where
        // crossOrigin='anonymous' would fail).
        function loadLocalImg(src) {
            return new Promise(res => {
                if (!src) return res(null);
                const tryPlain = () => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; };
                const im = new Image();
                im.crossOrigin = 'anonymous';
                im.onload = () => res(im);
                im.onerror = tryPlain;
                im.src = src;
            });
        }
        function idCardShell(side, inner, W, H, K) {
            return `<div class="id-tpl-card relative overflow-hidden shadow-xl" style="width:${W}px;height:${H}px;border-radius:${Math.round(16 * K)}px;border:1px solid #374151;background:#f1f5f9;">
                <img src="${ID_TPL_FILES[side]}" alt="ID ${side}" onerror="this.closest('.id-tpl-card').classList.add('no-template'); this.style.display='none';">
                ${inner}
            </div>`;
        }
        function idPhotoHTML(student, L, K) {
            const P = L.profilePic;
            // Circular photo wrapped in a dotted yellow ring ("yellow line dot circle"),
            // ring separated from the photo by ringGap. Reads style/color from P.border.
            const bstyle = P.borderStyle || (String(P.border).match(/dotted|dashed|solid/) || ['dotted'])[0];
            const bcolor = P.borderColor || (String(P.border).match(/#[0-9a-fA-F]{3,8}/) || ['#facc15'])[0];
            const bw = Math.max(1, (parseFloat(P.borderWidth ?? P.border) || 3) * K);
            const ringGap = Math.max(2, (parseFloat(P.ringGap) || 4) * K);
            const D = Math.round((parseFloat(P.width) || 96) * K);
            const DH = Math.round((parseFloat(P.height) || parseFloat(P.width) || 96) * K);
            const photoRadius = P.borderRadius || '50%';
            const inner = `width:${D}px;height:${DH}px;border-radius:${photoRadius};overflow:hidden;`;
            let img = `<div style="${inner} background-color: #e5e7eb; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: ${Math.round(32 * K)}px; color: #6b7280;">${student.firstName.charAt(0)}</div>`;
            if (student.pic) img = `<img src="${student.pic}" crossorigin="anonymous" style="${inner} object-fit: cover;" onerror="this.src='https://placehold.co/150x150/e2e8f0/64748b?text=${student.firstName.charAt(0)}'">`;
            return `<div style="width:${D + 2 * (ringGap + bw)}px;height:${DH + 2 * (ringGap + bw)}px;flex-shrink:0;margin-top:${P.marginTop || '0px'};margin-bottom:${P.marginBottom || '0px'};margin-left:${P.marginLeft || '0px'};margin-right:${P.marginRight || '0px'};border-radius:${photoRadius};border:${bw}px ${bstyle} ${bcolor};padding:${ringGap}px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;">${img}</div>`;
        }
        function idFrontHTML(student, L, K) {
            const C = L.churchName, D = L.detailsText;
            const row = (lab, val, style = D) => `<div style="display: flex; margin-bottom: ${Math.round(4 * K)}px;"><span style="width: ${style.labelWidth || D.labelWidth}; color: ${style.labelColor || D.labelColor};">${lab}</span> <span style="font-size:${style.fontSize || D.fontSize};font-weight:${style.fontWeight || D.fontWeight};color:${style.color || D.color};">${val}</span></div>`;
            // 3.png mini logo above Full Name (position via dx/dy, hidden if 3.png missing)
            const LP = getLogoPos('front', L);
            const logo = `<img src="3.png" alt="" style="display:block;flex-shrink:0;width:${Math.round(LP.size * K)}px;height:auto;max-width:none;margin-right:${Math.round(8 * K)}px;transform:translate(${(LP.dx * K).toFixed(1)}px,${(LP.dy * K).toFixed(1)}px);" onerror="this.remove()">`;
            return `
                <div style="position:absolute;inset:0;display:flex;flex-direction:column;padding:${Math.round(16 * K)}px;">
                    <div style="display:flex;align-items:center;justify-content:center;text-align:left;padding-left:${Math.round(8 * K)}px;padding-right:${Math.round(8 * K)}px;">
                        ${logo}
                        <h4 style="flex:1;font-size: ${C.fontSize}; font-weight: ${C.fontWeight}; color: ${C.color}; margin-top: ${C.marginTop}; margin-bottom: ${C.marginBottom}; margin-left: ${C.marginLeft}; margin-right: ${C.marginRight}; letter-spacing: 0.05em; line-height: 1.2;">Mekane semaet K/Estifanos Betekrstiyan fre Haymanot S/T/Bet</h4>
                    </div>
                    <div style="flex:1;display:flex;align-items:center;justify-content:space-between;gap:${Math.round(16 * K)}px;margin-top:${Math.round(-12 * K)}px;padding:${Math.round(8 * K)}px;">
                        <div style="font-size: ${D.fontSize}; font-weight: ${D.fontWeight}; color: ${D.color}; margin-top: ${D.marginTop}; margin-bottom: ${D.marginBottom}; margin-left: ${D.marginLeft}; margin-right: ${D.marginRight}; padding: ${Math.round(8 * K)}px; flex: 1; line-height: 1.5;">
                            ${row('Full Name :', `${student.firstName || ''} ${student.lastName || ''}`.trim() || 'N/A')}
                            ${row('Age :', student.age || 'N/A')}
                            ${row('Phone :', student.phone || 'N/A')}
                            ${row('Sex :', student.sex || 'N/A')}
                            ${row('Class :', student.className || 'N/A', D)}
                        </div>
                        <div style="flex-shrink:0;">${idPhotoHTML(student, L, K)}</div>
                    </div>
                </div>`;
        }
        function idBackHTML(student, L, K, qrId) {
            const E = L.emergencyText;
            const LP = getLogoPos('qr', L); // 3.png in QR center (offsets/sizes are scale-independent here)
            const grp = (lab, val) => `<div style="display: flex; flex-direction: column; margin-bottom: ${Math.round(12 * K)}px; align-items: flex-start;">
                    <span style="color: ${E.labelColor}; font-size: ${E.labelFontSize}; text-transform: uppercase; letter-spacing: 0.05em;">${lab}</span>
                    <span>${val}</span>
                </div>`;
            return `
                <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:${Math.round(24 * K)}px;gap:${Math.round(16 * K)}px;">
                    <div style="font-size: ${E.fontSize}; font-weight: ${E.fontWeight}; color: ${E.color}; margin-top: ${E.marginTop}; margin-bottom: ${E.marginBottom}; margin-left: ${E.marginLeft}; margin-right: ${E.marginRight}; padding: ${Math.round(8 * K)}px; flex: 1; line-height: 1.5; text-align: left;">
                        ${grp('Emergency Name :', student.emerName || 'N/A')}
                        ${grp('Phone :', student.emerPhone || 'N/A')}
                    </div>
                    <div style="position:relative;width:${L.qrCode.width}px;height:${L.qrCode.height}px;flex-shrink:0;isolation:isolate;overflow:hidden;">
                        <div id="${qrId}" style="position:absolute;inset:0;z-index:1;background-color:${L.qrCode.bgColor};padding:${L.qrCode.padding};border:0;box-shadow:none;width:100%;height:100%;overflow:hidden;"></div>

                    </div>
                </div>`;
        }

        // Sample students removed. Any old sample/test entries are purged from every device on load.
        const SAMPLE_STUDENT_IDS = ['STU-101', 'STU-102', 'STU-201', 'STU-301', 'STU-9999', 'STU-8888', 'STU-5535', 'STU-8153', 'STU-4918'];
        let students = JSON.parse(localStorage.getItem('churchStudents')) || [];
        if (students.some(s => SAMPLE_STUDENT_IDS.includes(String(s.id)))) {
            students = students.filter(s => !SAMPLE_STUDENT_IDS.includes(String(s.id)));
            localStorage.setItem('churchStudents', JSON.stringify(students));
            if (typeof idbSet === 'function') idbSet('churchStudents', students);
            try {
                const d = JSON.parse(localStorage.getItem('churchAttendance') || '{}');
                let changed = false;
                SAMPLE_STUDENT_IDS.forEach(id => { if (id in d) { delete d[id]; changed = true; } });
                if (changed) { localStorage.setItem('churchAttendance', JSON.stringify(d)); if (typeof idbSet === 'function') idbSet('churchAttendance', d); }
            } catch (e) {}
        }
        let base64Image = null;
        let selectedAttendanceGroup = '';
        let currentStudentId = null;
        const views = document.querySelectorAll('.app-view');
        const navBtns = { 'class': document.getElementById('nav-class'), 'attendance': document.getElementById('nav-attendance'), 'new': document.getElementById('nav-new'), 'settings': document.getElementById('nav-settings') };
        function switchNavTabVisualOnly(tabName) {
            Object.keys(navBtns).forEach(key => {
                const btn = navBtns[key];
                if (!btn) return;
                const active = key === tabName;
                btn.className = active ? "apk-nav-item active" : "apk-nav-item";
                btn.setAttribute("aria-current", active ? "page" : "false");
            });
        }

        function showModal(title, message) { setTimeout(fhSyncBackHistory, 0); document.getElementById('modalTitle').innerText = title; document.getElementById('modalMessage').innerText = message; const modal = document.getElementById('customModal'); const content = document.getElementById('modalContent'); modal.classList.remove('hidden'); modal.classList.add('flex'); setTimeout(() => { content.classList.remove('scale-95'); content.classList.add('scale-100'); }, 10); }
        function hideModal() { const modal = document.getElementById('customModal'); const content = document.getElementById('modalContent'); content.classList.remove('scale-100'); content.classList.add('scale-95'); setTimeout(() => { modal.classList.remove('flex'); modal.classList.add('hidden'); }, 200); }

        function initApp() { generateClassButtons(); showView('home-root'); switchNavTabVisualOnly(''); }
        // Start on empty home page instead of auto-opening a student ID
        let _autoOpened = true;
        function autoOpenFirstStudentID() { return; }
        function backFromStudentDetail() {
            if (currentStudentId) {
                const st = students.find(s => s.id === currentStudentId);
                const cls = st ? getCleanClassNumber(st.className) : '';
                if (cls !== '') { openClassStudents(cls); return; }
            }
            showView('class-root');
        }
        function switchNavTab(tabName) { 
            const activeView = [...document.querySelectorAll('.app-view')].find(v => !v.classList.contains('hidden'));
            const activeId = activeView ? activeView.id : '';
            const isTabActive =
                (tabName === 'settings' && activeId === 'view-settings') ||
                (tabName === 'class' && ['view-class-root', 'view-class-list', 'view-student-detail'].includes(activeId)) ||
                (tabName === 'attendance' && ['view-attendance-root', 'view-attendance-list'].includes(activeId)) ||
                (tabName === 'new' && activeId === 'view-new-root');
            if (isTabActive) {
                if (tabName === 'new' && typeof editingStudentId !== 'undefined' && editingStudentId) {
                    editingStudentId = null;
                    base64Image = null;
                    const h2 = document.querySelector('#view-new-root h2');
                    if (h2) h2.innerText = 'Register';
                    const cancelBtn = document.getElementById('edit-cancel-btn');
                    if (cancelBtn) cancelBtn.classList.add('hidden');
                }
                showView('home-root');
                switchNavTabVisualOnly('');
                return;
            }
            if (tabName === 'settings') { openSettingsPage(); return; }
            switchNavTabVisualOnly(tabName);
            if (tabName === 'class') showView('class-root'); 
            if (tabName === 'attendance') { backToAttendanceModes(); showView('attendance-root'); } 
            if (tabName === 'new') { if (!editingStudentId) restoreAttendanceGroupSelection(''); showView('new-root'); goToStep(1); } 
        }
        function showView(viewId) {
            const prevActive = [...views].find(v => !v.classList.contains('hidden'));
            if (typeof fhRecordViewChange === 'function') fhRecordViewChange(prevActive ? prevActive.id : '', viewId);
            views.forEach(v => v.classList.add('hidden'));
            const target = document.getElementById('view-' + viewId);
            if (target) { target.classList.remove('hidden'); target.classList.add('fade-in'); document.getElementById('main-container').scrollTop = 0; }
            const navBar = document.getElementById('bottom-nav-bar');
            const camOpen = !!(document.getElementById('camera-modal')?.classList.contains('active'));
            if (navBar) navBar.classList.toggle('hidden', camOpen);
            if (viewId === 'home-root' && !_fhRestoringHistory) switchNavTabVisualOnly('');
            if (typeof fhSyncBackHistory === 'function') fhSyncBackHistory();
        }
        function generateClassButtons() {
            const classContainer = document.getElementById('class-buttons-container');
            const attContainer = document.getElementById('attendance-buttons-container');
            classContainer.innerHTML = ''; attContainer.innerHTML = '';
            const arrow = `<svg class="cls-icon-arrow w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>`;
            // Main student-class list remains Class 1–8.
            for (let i = 1; i <= 8; i++) {
                const classBtn = document.createElement('button');
                classBtn.className = 'cls-icon-btn';
                classBtn.innerHTML = `<div class="cls-icon-circle"><i class="fa-solid fa-id-card"></i></div><span class="cls-icon-label">Class ${i}</span>${arrow}`;
                classBtn.onclick = () => openClassStudents(i);
                classContainer.appendChild(classBtn);
            }

            // The two picker actions contain Classes 1–8 only.
            // Classes 9–11 are separate direct buttons on the Attendance home screen.
            for (let i = 1; i <= 8; i++) {
                const attBtn = document.createElement('button');
                attBtn.className = 'cls-icon-btn';
                attBtn.dataset.classNumber = String(i);
                attBtn.innerHTML = `<div class="cls-icon-circle"><i class="fa-solid fa-users"></i></div><span class="cls-icon-label">Class ${i}</span>${arrow}`;
                attBtn.onclick = () => {
                    // Read the mode chosen in the Attendance picker, not a stale global value.
                    const selectedMode = attContainer.dataset.mode || attendanceMode;
                    openAttendanceTable(i, selectedMode === 'mark');
                };
                attContainer.appendChild(attBtn);
            }
        }

        let attendanceMode = 'attendance';

        // Class 9, 10 and 11 open their Attendance tables directly from the
        // Attendance home screen; they are not part of the Mark/class picker.
        function openDirectAttendanceClass(classNum) {
            attendanceMode = 'attendance';
            const attContainer = document.getElementById('attendance-buttons-container');
            if (attContainer) attContainer.dataset.mode = 'attendance';
            openAttendanceTable(Number(classNum), false);
        }

        function selectAttendanceMode(mode) {
            attendanceMode = mode === 'mark' ? 'mark' : 'attendance';
            const attContainer = document.getElementById('attendance-buttons-container');
            if (attContainer) attContainer.dataset.mode = attendanceMode;
            document.getElementById('attendance-mode-actions').classList.add('hidden');
            document.getElementById('attendance-class-picker').classList.remove('hidden');
            const pickerTitle = document.getElementById('attendance-class-picker-title');
            if (pickerTitle) pickerTitle.textContent = '';
            const buttons = document.querySelectorAll('#attendance-buttons-container .cls-icon-btn');
            buttons.forEach((btn, index) => {
                const classNumber = Number(btn.dataset.classNumber || (index + 1));
                const icon = btn.querySelector('.cls-icon-circle i');
                if (icon) icon.className = attendanceMode === 'mark' ? 'fa-solid fa-pen-to-square' : 'fa-solid fa-clipboard-check';
                // Class 9, 10 and 11 are available only in Attendance, not Mark.
                btn.classList.toggle('hidden', attendanceMode === 'mark' && classNumber > 8);
            });
        }
        function backToAttendanceModes() {
            const actions = document.getElementById('attendance-mode-actions');
            const picker = document.getElementById('attendance-class-picker');
            if (actions) actions.classList.remove('hidden');
            if (picker) picker.classList.add('hidden');
            attendanceMode = 'attendance';
            const attContainer = document.getElementById('attendance-buttons-container');
            if (attContainer) attContainer.dataset.mode = 'attendance';
        }

        function openClassStudents(classNum) {
            const cls = Number(getCleanClassNumber(classNum)) || Number(classNum);
            document.getElementById('class-list-title').innerText = `Class ${cls}`;
            const container = document.getElementById('class-students-container');
            const renderList = () => {
                container.innerHTML = '';
                const classStudents = students.filter(s => getCleanClassNumber(s.className) == cls);
                if (classStudents.length === 0) {
                    container.innerHTML = `<p class="text-gray-400 text-center py-10 bg-gray-800/50 rounded-2xl border border-gray-700">No students found in this class.</p>`;
                } else {
                    classStudents.forEach(student => {
                        const btn = document.createElement('button');
                        btn.className = "w-full min-h-[60px] text-left px-3.5 py-3 rounded-2xl bg-[#0f1623] border border-white/[0.08] active:bg-[#151e2e] active:scale-[0.985] font-medium text-slate-100 flex items-center gap-3 transition-all";
                        let avatar = `<div class="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 flex items-center justify-center font-bold text-sm shrink-0">${(student.firstName || '?').charAt(0)}</div>`;
                        if (student.pic) avatar = `<img src="${student.pic}" class="w-10 h-10 rounded-xl object-cover border border-white/10 shrink-0" onerror="this.src='https://placehold.co/100x100/6366f1/ffffff?text=${(student.firstName || '?').charAt(0)}'">`;
                        btn.innerHTML = `${avatar} <div class="min-w-0 flex-1"><div class="font-semibold text-sm text-slate-100 truncate">${student.firstName || ''} ${student.lastName || ''}</div><div class="text-[11px] text-slate-400 font-mono truncate">ID: ${student.id}</div></div><svg class="w-4 h-4 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>`;
                        btn.onclick = () => openStudentDetail(student.id);
                        container.appendChild(btn);
                    });
                }
            };
            if (isLazyMode() && !fhLoadedClasses.has(String(cls)) && students.filter(s => getCleanClassNumber(s.className) == cls).length === 0) {
                container.innerHTML = `<p class="text-indigo-300 text-center py-10 bg-gray-800/50 rounded-2xl border border-gray-700">Loading Class ${cls}...</p>`;
                showView('class-list');
                fhLazyFetchClassRoster(cls).then(renderList);
                return;
            }
            renderList();
            showView('class-list');
            if (isLazyMode() && !fhLoadedClasses.has(String(cls))) {
                fhLazyFetchClassRoster(cls).then(() => {
                    const active = document.getElementById('view-class-list');
                    if (active && !active.classList.contains('hidden')) renderList();
                });
            }
        }

        function openStudentDetail(id) {
            const student = students.find(s => String(s.id) === String(id));
            if (!student) return;
            if (student._summaryOnly && !fhLoadedDetails.has(String(id))) {
                currentStudentId = id;
                const cardEl = document.getElementById('student-id-card');
                if (cardEl) cardEl.innerHTML = '<div class="py-12 text-center text-indigo-300 font-medium">Loading Student ID...</div>';
                showView('student-detail');
                fhLazyFetchSingleStudentDetail(id).then((loaded) => {
                    if (String(currentStudentId) === String(id)) {
                        if (loaded && !loaded._summaryOnly) openStudentDetail(id);
                        else if (cardEl) cardEl.innerHTML = '<div class="py-12 text-center text-amber-300 font-medium">Connect to internet to load full ID card.</div>';
                    }
                });
                return;
            }
            currentStudentId = id;
            currentIDSide = 0;
            const card = document.getElementById('student-id-card');
            // PAGE DISPLAY uses ID_LAYOUT_preview (scaled for the screen). Download uses ID_LAYOUT.
            const K = ID_PAGE_K, L = ID_PAGE_LAYOUT;

            card.innerHTML = `
                <h3 class="text-xl font-bold text-white mb-1">${student.firstName} ${student.lastName}</h3>
                <p class="text-gray-400 font-medium mb-1">${student.churchName || 'Church Member'}</p>
                <p class="text-xs bg-indigo-900/50 text-indigo-300 px-3 py-1 rounded-full mb-6 font-mono font-semibold">ID: ${student.id}</p>

                <div class="w-full mt-4 bg-gray-900 p-2 rounded-2xl">
                  <div class="id-display-holder" id="id-display-holder">
                    <div class="id-display-viewport" id="id-display-viewport" style="width:${ID_PAGE_W}px;height:${ID_PAGE_H}px;">
                      <div class="id-display-stack" id="id-display-stack" style="width:${ID_PAGE_STACK_W}px;height:${ID_PAGE_H}px;gap:0;">
                        ${idCardShell('front', idFrontHTML(student, L, K), ID_PAGE_W, ID_PAGE_H, K)}
                        ${idCardShell('back', idBackHTML(student, L, K, 'qr-code-container'), ID_PAGE_W, ID_PAGE_H, K)}
                      </div>
                    </div>
                  </div>
                </div>

                <div class="w-full flex items-stretch gap-2 mt-8">
                  <button id="download-id-btn" onclick="downloadIDCards()" class="flex-1 min-w-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 rounded-xl active:scale-[0.98] shadow-lg transition-all flex items-center justify-center gap-2">
                    <i class="fa-solid fa-download"></i> Download ID Cards
                  </button>
                  <button id="more-student-btn" onclick="toggleStudentActions()" aria-label="More student actions" title="More" class="shrink-0 px-5 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl active:scale-[0.98] shadow-lg transition-all flex items-center justify-center gap-2">
                    <i class="fa-solid fa-ellipsis"></i><span>More</span>
                  </button>
                </div>
                <div id="student-more-actions" class="hidden w-full flex-col gap-2 mt-3">
                  <button onclick="editCurrentStudent()" class="w-full bg-indigo-700 hover:bg-indigo-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2"><i class="fa-solid fa-pen-to-square"></i> Edit ID</button>
                  <button onclick="deleteCurrentStudent()" class="w-full bg-red-700 hover:bg-red-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2"><i class="fa-solid fa-trash"></i> Delete</button>
                </div>
            `;

            renderQrInto(document.getElementById('qr-code-container'), student, L.qrCode.width, L);
            renderIDLayoutControls();
            showView('student-detail');
            requestAnimationFrame(fitPageIDStack);
            setTimeout(fitPageIDStack, 80);
        }

        function refreshIDLayoutImmediately(layout, kind) {
            // Download settings must NEVER redraw or alter the on-page preview.
            // They are consumed only by downloadIDCards()/composeIDFace().
            if (kind !== 'preview') return;

            const student = students.find(s => String(s.id) === String(currentStudentId));
            if (!student) return;

            const K = ID_PAGE_K;
            const scaled = scaleIDLayout(ID_LAYOUT_preview, K);
            const stack = document.getElementById('id-display-stack');
            if (stack) {
                stack.innerHTML =
                    idCardShell('front', idFrontHTML(student, scaled, K), ID_PAGE_W, ID_PAGE_H, K) +
                    idCardShell('back', idBackHTML(student, scaled, K, 'qr-code-container'), ID_PAGE_W, ID_PAGE_H, K);
                renderQrInto(document.getElementById('qr-code-container'), student, scaled.qrCode.width, scaled);
                requestAnimationFrame(fitPageIDStack);
            }

            // The before-download preview follows Preview settings only.
            const overlay = document.getElementById('id-preview-overlay');
            const stage = document.getElementById('id-preview-stage');
            if (overlay && stage && overlay.classList.contains('active')) {
                const PK = IDP_K;
                const previewScaled = scaleIDLayout(ID_LAYOUT_preview, PK);
                stage.innerHTML =
                    idCardShell('front', idFrontHTML(student, previewScaled, PK), IDP_W, IDP_H, PK) +
                    idCardShell('back', idBackHTML(student, previewScaled, PK, 'qr-code-container-preview'), IDP_W, IDP_H, PK);
                renderQrInto(document.getElementById('qr-code-container-preview'), student, previewScaled.qrCode.width, previewScaled);
                requestAnimationFrame(fitIDPreview);
            }
        }

        function renderIDLayoutControls() {
            const configs = [
                { id: 'id-preview-layout-fields', layout: ID_LAYOUT_preview, kind: 'preview' },
                { id: 'id-download-layout-fields', layout: ID_LAYOUT, kind: 'download' }
            ];
            configs.forEach(cfg => {
                const host = document.getElementById(cfg.id);
                if (!host) return;
                const fields = [];
                // Keep the existing four-way position controls and expose only the
                // requested logo, QR, profile size and profile-border properties.
                Object.keys(cfg.layout).forEach(section => {
                    const values = cfg.layout[section];
                    if (!values || typeof values !== 'object') return;
                    ['marginLeft','marginRight','marginTop','marginBottom'].forEach(prop => {
                        if (values[prop] !== undefined) fields.push({section, prop, value:values[prop]});
                    });
                });
                const extras = {
                    logoAboveName: ['size','left','right','up','down'],
                    qrLogo: ['size','left','right','up','down'],
                    qrCode: ['width','height'],
                    profilePic: ['width','height','borderWidth','borderColor','borderStyle']
                };
                Object.entries(extras).forEach(([section, props]) => props.forEach(prop => {
                    const values = cfg.layout[section];
                    if (values && values[prop] !== undefined) fields.push({section, prop, value:values[prop]});
                }));
                host.innerHTML = fields.map((f, index) => {
                    const friendly = { 'logoAboveName.size':'Logo Size', 'qrLogo.size':'QR Center Logo Size', 'qrCode.width':'QR Code Width / Size', 'qrCode.height':'QR Code Height / Size' };
                    const label = friendly[`${f.section}.${f.prop}`] || `${f.section} ${f.prop}`.replace(/([A-Z])/g, ' $1');
                    const isColor = /Color$/.test(f.prop);
                    const isStyle = f.prop === 'borderStyle';
                    const inputType = isColor || isStyle ? 'text' : 'number';
                    return `<div class="id-layout-field"><label for="${cfg.kind}-layout-${index}">${escapeHTML(label)}</label><input id="${cfg.kind}-layout-${index}" data-section="${escapeHTML(f.section)}" data-prop="${escapeHTML(f.prop)}" value="${escapeHTML(String(f.value))}" type="${inputType}" autocomplete="off" inputmode="${isColor || isStyle ? 'text' : 'decimal'}" step="1"></div>`;
                }).join('');
                host.querySelectorAll('input[data-section]').forEach(input => {
                    const applyValue = (finalize = false) => {
                        const section = input.dataset.section, prop = input.dataset.prop;
                        const oldValue = cfg.layout[section][prop], raw = input.value.trim();
                        if (!raw) return;
                        let value = raw;
                        if (typeof oldValue === 'number') {
                            const parsed = Number(raw); if (!Number.isFinite(parsed)) return; value = parsed;
                        } else if (typeof oldValue === 'string' && !/Color$/.test(prop) && prop !== 'borderStyle') {
                            const oldMatch = oldValue.match(/^\s*(-?\d+(?:\.\d+)?)(px|%|rem|pt|em|vh|vw)?\s*$/i);
                            const newMatch = raw.match(/^\s*(-?\d+(?:\.\d+)?)(px|%|rem|pt|em|vh|vw)?\s*$/i);
                            if (newMatch) value = newMatch[1] + (newMatch[2] || (oldMatch ? oldMatch[2] : ''));
                            else if (prop === 'borderStyle' && ['solid','dashed','dotted'].includes(raw.toLowerCase())) value = raw.toLowerCase();
                            else if (/Color$/.test(prop) && /^#[0-9a-f]{3,8}$/i.test(raw)) value = raw;
                            else if (/Color$/.test(prop)) return;
                        }
                        cfg.layout[section][prop] = value;
                        // Keep legacy composite border string synchronized for old render paths.
                        if (section === 'profilePic' && ['borderWidth','borderColor','borderStyle'].includes(prop)) {
                            const P = cfg.layout.profilePic;
                            P.border = `${P.borderWidth || 3}px ${P.borderStyle || 'dotted'} ${P.borderColor || '#EdB200'}`;
                        }
                        if (cfg.kind === 'preview') {
                            ID_PAGE_LAYOUT = scaleIDLayout(ID_LAYOUT_preview, ID_PAGE_K);
                            refreshIDLayoutImmediately(ID_LAYOUT_preview, 'preview');
                        }
                        if (finalize) input.value = String(value);
                    };
                    input.addEventListener('input', () => applyValue(false));
                    input.addEventListener('change', () => applyValue(true));
                    input.addEventListener('blur', () => applyValue(true));
                });
            });
        }

        function deleteCurrentStudent() {
            const student = students.find(s => s.id === currentStudentId);
            if (!student) return;
            showConfirm('Delete Student', `Are you sure you want to delete ${student.firstName} ${student.lastName}? This cannot be undone.`, () => {
                const deletedId = String(student.id);
                const classNum = getCleanClassNumber(student.className);
                const groupNum = typeof attendanceGroupClassNumber === 'function' ? attendanceGroupClassNumber(student.attendanceGroup) : 0;
                students = students.filter(s => String(s.id) !== deletedId);
                if (typeof addPendingStudentIds === 'function') {
                    addPendingStudentIds('fh_pending_fre_deletes_v1', [deletedId]);
                    addPendingStudentIds('fh_pending_mirror_deletes_v1', [deletedId]);
                }
                if (fbReady && navigator.onLine) {
                    const delUpdates = {};
                    delUpdates['studentDetails/' + deletedId] = null;
                    if (classNum) delUpdates['studentIndexByClass/' + classNum + '/' + deletedId] = null;
                    if (groupNum >= 9 && groupNum <= 11) delUpdates['studentIndexByClass/' + groupNum + '/' + deletedId] = null;
                    fb.update(fb.ref(fb.db), delUpdates).catch(() => {});
                }
                persistStudents();
                const attendance = getAttendanceData();
                delete attendance[deletedId];
                saveAttendanceData(attendance, [deletedId]);
                const marks = getMarksData();
                delete marks[deletedId];
                saveMarksData(marks, [deletedId]);
                currentStudentId = null;
                openClassStudents(classNum || groupNum || 1);
                showToastApp('Student deleted successfully');
            });
        }

        function readDataStore(key) {
            try { const value = JSON.parse(localStorage.getItem(key) || '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; }
            catch (e) { return {}; }
        }
        function getAttendanceData() { return readDataStore('churchAttendance'); }
        function getMarksData() { return readDataStore('churchMarks'); }
        function getDataForMode(mode = attendanceMode) { return mode === 'mark' ? getMarksData() : getAttendanceData(); }
        function saveAttendanceData(data, onlyStudentIds = null) {
            localStorage.setItem('churchAttendance', JSON.stringify(data));
            if (typeof idbSet === 'function') idbSet('churchAttendance', data);
            if (!applyingRemote && typeof markCloudPending === 'function') {
                markCloudPending('pending_attendance_sync');
                if (typeof addPendingStudentIds === 'function') addPendingStudentIds('pending_attendance_ids', onlyStudentIds);
            }
            if (typeof pushAttendanceToFirebase === 'function') pushAttendanceToFirebase(onlyStudentIds);
        }
        function saveMarksData(data, onlyStudentIds = null) {
            localStorage.setItem('churchMarks', JSON.stringify(data));
            if (typeof idbSet === 'function') idbSet('churchMarks', data);
            if (!applyingRemote && typeof markCloudPending === 'function') {
                markCloudPending('pending_marks_sync');
                if (typeof addPendingStudentIds === 'function') addPendingStudentIds('pending_marks_ids', onlyStudentIds);
            }
            if (typeof pushMarksToFirebase === 'function') pushMarksToFirebase(onlyStudentIds);
        }
        // v21 stored both screens in churchAttendance. Preserve a backup, then
        // move legacy rows to the Mark store so they cannot reappear in Attendance.
        function migrateLegacyLocalData() {
            if (localStorage.getItem('fh_mark_attendance_split_v1') === '1') return;
            const legacy = getAttendanceData();
            const existingMarks = getMarksData();
            if (Object.keys(legacy).length) {
                try { localStorage.setItem('churchAttendance_legacy_backup', JSON.stringify(legacy)); } catch (e) {}
                const merged = Object.assign({}, legacy, existingMarks);
                localStorage.setItem('churchMarks', JSON.stringify(merged));
                if (typeof idbSet === 'function') idbSet('churchMarks', merged);
                localStorage.setItem('churchAttendance', '{}');
                if (typeof idbSet === 'function') idbSet('churchAttendance', {});
                if (!applyingRemote && typeof markCloudPending === 'function') markCloudPending('pending_marks_sync');
            }
            localStorage.setItem('fh_mark_attendance_split_v1', '1');
        }

        function openAttendanceTable(classNum, editMode = attendanceMode === 'mark') {
            
            const pickerEl = document.getElementById('attendance-class-picker');
            fhAttendanceFromPicker = !!(pickerEl && !pickerEl.classList.contains('hidden'));
            currentClass = classNum;
            attendanceMode = editMode ? 'mark' : 'attendance';
            const titleFn = typeof attendanceBucketLabel === 'function' ? attendanceBucketLabel : (n => 'Class ' + n);
            document.getElementById('attendance-list-title').innerText =
                `${titleFn(classNum)} ${editMode ? 'Mark' : 'Attendance'}`;
            const tableBody = document.getElementById('attendance-table-body');
            if (tableBody) {
                tableBody.dataset.activeClass = String(classNum);
                tableBody.dataset.mode = attendanceMode;
            }
            const markHint = document.getElementById('attendance-mark-hint');
            if (markHint) markHint.classList.add('hidden');
            const scanCol = document.getElementById('att-scan-col'); if (scanCol) scanCol.classList.toggle('hidden', editMode);
            const markUpdates = document.getElementById('updated-mark-col');
            const attendanceUpdates = document.getElementById('updated-attendance-col');
            if (markUpdates) markUpdates.classList.toggle('hidden', !editMode);
            if (attendanceUpdates) attendanceUpdates.classList.toggle('hidden', editMode);
            renderAttendanceTable(classNum);
            if (attendanceMode === 'mark' && Number(classNum) >= 1 && Number(classNum) <= 8) {
                const markBody = document.getElementById('attendance-table-body');
                if (markBody) markBody.dataset.activeMarkClass = String(classNum);
            }
            updateScanBtnUI();
            const sess = scanSessions[classNum];
            if (sess) tickCountdown(sess);
            showView('attendance-list');
            const needsLazy = isLazyMode() && !(editMode ? fhLoadedMarkClasses.has(String(classNum)) : fhLoadedAttClasses.has(String(classNum)));
            if (needsLazy) {
                const tbody = document.getElementById('attendance-table-body');
                if (tbody && classStudentsOf(classNum).length === 0) {
                    tbody.innerHTML = '<tr><td colspan="31" style="text-align:center; padding:32px; color:#a5b4fc;">Loading ' + titleFn(classNum) + '...</td></tr>';
                }
                fhLazyFetchClassAttendanceOrMarks(classNum, editMode).then(() => {
                    if (String(currentClass) === String(classNum)) renderAttendanceTable(classNum);
                });
            }
        }

        function renderAttendanceTable(classNum) {
            const tbody = document.getElementById('attendance-table-body');
            tbody.innerHTML = '';
            const tableMode = tbody.dataset.mode || attendanceMode;
            // Attach delegated handlers once for every class, including classes that
            // are initially empty and receive students later.
            if (!tbody.dataset.markHandler) {
                tbody.dataset.markHandler = '1';
                tbody.addEventListener('click', event => {
                    if (tbody.dataset.mode !== 'mark') return;
                    const cell = event.target.closest('td.att-mark-cell');
                    if (!cell || cell.querySelector('input') || cell.dataset.value !== '') return;
                    const row = cell.closest('tr');
                    if (!row || !row.dataset.sid) return;
                    beginManualMarkEntry(cell, false);
                });
                tbody.addEventListener('dblclick', event => {
                    const cell = event.target.closest('td.att-mark-cell');
                    if (!cell || cell.querySelector('input')) return;
                    const markIndex = Number(cell.dataset.markIndex);
                    const studentId = cell.dataset.studentId;
                    if (!studentId || !Number.isInteger(markIndex) || markIndex < 0 || markIndex > 25) return;
                    const mode = tbody.dataset.mode === 'attendance' ? 'attendance' : 'mark';
                    const value = String(cell.dataset.value ?? '');
                    const isPermission = value === '2' && (cell.title || '').startsWith('Permission');
                    // Permission changes must use the same reason-based update flow
                    // in both Marks and Attendance. Do not apply Permission immediately.
                    if (value === '0') {
                        event.preventDefault();
                        event.stopImmediatePropagation();
                        requestCellUpdate(cell, mode, true);
                        return;
                    }
                    if (isPermission) {
                        event.preventDefault();
                        event.stopImmediatePropagation();
                        requestCellUpdate(cell, mode);
                        return;
                    }
                    // Only populated cells open the reason-based update flow.
                    if (value === '') return;
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    requestCellUpdate(cell, mode);
                });
            }
            const classStudents = classStudentsOf(classNum).sort((a, b) => a.firstName.localeCompare(b.firstName));
            const attData = getDataForMode(tableMode);
            const mxRaw = maxMarkOfClass(classNum); // highest mark actually registered in this class
            const mx = Math.max(mxRaw, 1);

            if (classStudents.length === 0) { tbody.innerHTML = `<tr><td colspan="31" style="text-align:center; padding:40px; color:#9ca3af;">No students registered in this class.</td></tr>`; return; }
            let c = 1;
            classStudents.forEach(student => {
                const tr = document.createElement('tr');
                tr.dataset.sid = student.id;
                const genderChar = student.sex ? student.sex.charAt(0) : '-';

                let html = `<td style="color:#9ca3af">${c}</td><td><span style="font-weight:500;color:#f3f4f6;">${student.firstName} ${student.lastName}</span></td><td>${genderChar}</td>`;
                
                const marks = attData[student.id] || [];
                // Index of this student's first registered mark (they may have joined mid-month)
                let firstIdx = -1;
                for (let fi = 0; fi < 26; fi++) { if (String(marks[fi] ?? '') !== '') { firstIdx = fi; break; } }
                const beforeRegistrationIdx = Math.max(firstIdx, Math.max(0, (parseInt(student.startMark, 10) || 1) - 1));
                let total = 0;
                for (let i = 0; i < 26; i++) {
                    const val = String(marks[i] ?? '');
                    if (val !== '') {
                        total += parseInt(val) || 0;
                        html += `<td data-value="${val}" data-student-id="${student.id}" data-mark-index="${i}" class="att-mark-cell" title="Mark ${i + 1}: Score ${val}"><span style="color:${MARK_COLORS[val] || '#f3f4f6'};font-size:1.1rem;font-weight:bold">${val}</span>${hasCellUpdate(student.id, i, tableMode) ? `<i class="fa-solid ${tableMode === 'mark' ? 'fa-pen' : 'fa-user-check'} text-amber-400" title="Updated ${tableMode}" style="font-size:9px;margin-left:3px"></i>` : ''}</td>`;
                    } else if (beforeRegistrationIdx > 0 && i < beforeRegistrationIdx) {
                        // Marks before this student's registration/first attendance show zero
                        // show 0 — display only, not counted in total/percent, not clickable
                        html += `<td data-value="" title="Mark ${i + 1}: before registration"><span style="color:#6b7280;font-size:1.1rem;font-weight:bold">-</span></td>`;
                    } else {
                        html += `<td data-value="" data-student-id="${student.id}" data-mark-index="${i}" class="att-mark-cell"></td>`;
                    }
                }
                
                const percent = ((total / (mx * 50)) * 100).toFixed(1);
                html += `<td style="color:#a5b4fc;font-weight:bold;">${total}</td><td style="color:#a5b4fc;font-weight:bold;">${percent}</td>`;
                
                tr.innerHTML = html; tbody.appendChild(tr); c++;
            });
        }

        function togglePermissionCell(cell, mode = getActiveAttendanceMode()) {
            const studentId = String(cell.dataset.studentId || '');
            const markIndex = Number(cell.dataset.markIndex);
            if (!studentId || !Number.isInteger(markIndex) || markIndex < 0 || markIndex > 25) return;
            const data = getDataForMode(mode);
            if (!Array.isArray(data[studentId])) data[studentId] = Array(26).fill('');
            const current = String(cell.dataset.value ?? '');
            const isPermission = current === '2' && (cell.title || '').startsWith('Permission');
            if (current !== '0' && !isPermission) return;
            const next = isPermission ? '0' : '2';
            data[studentId][markIndex] = next;
            if (mode === 'mark') saveMarksData(data); else saveAttendanceData(data);
            // Keep Permission changes visible in the matching Updated Mark /
            // Updated Attendance history as well as in the cell itself.
            const permissionReason = next === '2' ? 'Permission granted' : 'Permission removed';
            saveCellChangeLog(studentId, markIndex, mode, current, next, permissionReason);
            updateMarkCellUI(studentId, markIndex + 1, next,
                next === '2' ? `Permission Mark ${markIndex + 1}` : `Absent on Mark ${markIndex + 1}`, mode);
            if ('vibrate' in navigator) navigator.vibrate(60);
        }

        function beginManualMarkEntry(cell, updating = false, reason = '') {
            const studentId = cell.dataset.studentId, markIndex = Number(cell.dataset.markIndex);
            if (!studentId || !Number.isInteger(markIndex) || markIndex < 0 || markIndex > 25) return;
            const oldValue = cell.dataset.value || '';
            const student = students.find(st => String(st.id) === String(studentId));
            const firstRequired = Math.max(0, (parseInt(student && student.startMark, 10) || 1) - 1);
            const existingMarks = getMarksData()[studentId] || [];
            if (!updating) {
                for (let prior = firstRequired; prior < markIndex; prior++) {
                    if (String(existingMarks[prior] ?? '') === '') {
                        showToastApp(`Please fill Mark ${prior + 1} first`);
                        return;
                    }
                }
            }
            const input = document.createElement('input');
            input.type = 'number'; input.inputMode = 'numeric'; input.min = '0'; input.max = '50'; input.step = '1';
            input.value = oldValue;
            input.setAttribute('aria-label', `Mark ${markIndex + 1}`);
            input.style.cssText = 'width:42px;min-width:38px;padding:5px 2px;text-align:center;background:#111827;color:#fff;border:1px solid #818cf8;border-radius:6px;font-size:16px;';
            cell.innerHTML = ''; cell.appendChild(input);
            let saved = false;
            const save = () => {
                if (saved) return; saved = true;
                const raw = input.value.trim();
                if (raw === '' || !/^\d+$/.test(raw) || Number(raw) < 0 || Number(raw) > 50) {
                    showToastApp('Enter a mark number from 0 to 50'); renderAttendanceTable(currentClass); return;
                }
                const data = getMarksData();
                const marks = Array.isArray(data[studentId]) ? data[studentId].slice() : Array(26).fill('');
                marks[markIndex] = raw; data[studentId] = marks;
                saveMarksData(data);
                if (updating) saveCellChangeLog(studentId, markIndex, 'mark', oldValue, raw, reason);
                renderAttendanceTable(currentClass);
                showToastApp(updating ? 'Mark updated' : 'Mark saved');
            };
            input.addEventListener('keydown', event => {
                if (event.key === 'Enter') { event.preventDefault(); input.blur(); }
                if (event.key === 'Escape') { saved = true; renderAttendanceTable(currentClass); }
            });
            input.addEventListener('blur', save); input.focus(); input.select();
        }
        function getCellChangeLog() {
            try { return JSON.parse(localStorage.getItem('churchAttendanceChangeLog') || '{}'); } catch(e) { return {}; }
        }
        function saveCellChangeLog(studentId, markIndex, type, oldValue, newValue, reason) {
            const log = getCellChangeLog();
            const activeCls = Number(getActiveAttendanceClass() || currentClass || 0);
            const key = activeCls > 0 ? `${type}_${activeCls}_${studentId}_${markIndex}` : `${type}_${studentId}_${markIndex}`;
            if (!Array.isArray(log[key])) log[key] = [];
            const student = students.find(st => String(st.id) === String(studentId));
            log[key].push({
                type, classNum: activeCls, studentId, studentName: student ? `${student.firstName || ''} ${student.lastName || ''}`.trim() : String(studentId),
                markIndex, oldValue, newValue, reason, date: new Date().toISOString()
            });
            localStorage.setItem('churchAttendanceChangeLog', JSON.stringify(log));
        }
        function hasCellUpdate(studentId, markIndex, type) {
            const log = getCellChangeLog();
            const activeCls = Number(getActiveAttendanceClass() || currentClass || 0);
            const rows = [];
            const clsRows = log[`${type}_${activeCls}_${studentId}_${markIndex}`];
            const legacyRows = log[`${type}_${studentId}_${markIndex}`];
            if (Array.isArray(clsRows)) rows.push(...clsRows);
            if (Array.isArray(legacyRows)) rows.push(...legacyRows);
            return rows.some(r => {
                if (!r) return false;
                const rCls = Number(r.classNum || 0);
                return rCls > 0 ? rCls === activeCls : true;
            });
        }
        function requestCellUpdate(cell, type, creatingPermission = false) {
            const modal = ensureUpdateReasonModal();
            modal.dataset.sid = cell.dataset.studentId;
            modal.dataset.mi = cell.dataset.markIndex;
            modal.dataset.type = type;
            modal.dataset.old = cell.dataset.value || '';
            modal.dataset.permission = creatingPermission ? '1' : '0';
            const isPermission = creatingPermission || (String(cell.dataset.value || '') === '2' && (cell.title || '').startsWith('Permission'));
            modal.querySelector('#update-reason-title').textContent = type === 'attendance' ? (isPermission ? 'Update Attendance Permission' : 'Update Attendance') : (isPermission ? 'Update Mark Permission' : 'Update Mark');
            modal.querySelector('#update-new-value').value = creatingPermission ? '2' : (cell.dataset.value || '');
            const valueLabel = modal.querySelector('label[for="update-new-value"]');
            if (valueLabel) valueLabel.textContent = creatingPermission ? 'Permission Value (2)' : (type === 'attendance' ? 'New Attendance Value (0–50)' : 'New Mark Number (0–50)');
            modal.querySelector('#update-reason-text').value = '';
            modal.classList.add('active');
            modal.querySelector('#update-new-value').focus();
        }
        function ensureUpdateReasonModal() {
            let modal = document.getElementById('update-reason-modal');
            if (modal) return modal;
            modal = document.createElement('div'); modal.id = 'update-reason-modal'; modal.className = 'fri-modal'; modal.style.zIndex = '500';
            modal.innerHTML = `<div class="fri-modal-content">
                <h3 id="update-reason-title" class="text-lg font-bold mb-3 text-white">Update Mark</h3>
                <label for="update-new-value" class="block text-sm text-gray-300 mb-1">New Mark Number (0–50)</label>
                <input id="update-new-value" type="number" inputmode="numeric" min="0" max="50" step="1" placeholder="Enter new mark number" style="width:100%;padding:10px;border-radius:10px;background:#111827;color:white;border:1px solid #64748b;margin-bottom:12px">
                <label class="block text-sm text-gray-300 mb-1">Reason for update</label>
                <textarea id="update-reason-text" rows="3" placeholder="Write the reason..." style="width:100%;padding:10px;border-radius:10px;background:#111827;color:white;border:1px solid #64748b"></textarea>
                <div class="flex gap-2 mt-4"><button id="update-reason-cancel" class="fri-modal-btn fri-btn-cancel">Cancel</button><button id="update-reason-save" class="fri-modal-btn fri-btn-primary">Save</button></div>
            </div>`;
            document.body.appendChild(modal);
            modal.querySelector('#update-reason-cancel').onclick = () => {
                // Cancel is a true no-op: discard the pending cell reference and close.
                modal.classList.remove('active');
                delete modal.dataset.sid; delete modal.dataset.mi; delete modal.dataset.type; delete modal.dataset.old; delete modal.dataset.permission;
            };
            modal.querySelector('#update-reason-save').onclick = () => {
                const reason = modal.querySelector('#update-reason-text').value.trim();
                const valueInput = modal.querySelector('#update-new-value').value.trim();
                const creatingPermission = modal.dataset.permission === '1';
                if (creatingPermission && valueInput !== '2') {
                    showToastApp('Permission value must be 2'); return;
                }
                if (!/^\d+$/.test(valueInput) || Number(valueInput) < 0 || Number(valueInput) > 50) {
                    showToastApp('Enter a mark number from 0 to 50'); return;
                }
                if (!reason) { showToastApp('Please enter a reason'); return; }
                const sid = modal.dataset.sid, mi = Number(modal.dataset.mi), type = modal.dataset.type;
                if (!sid || !Number.isInteger(mi) || mi < 0 || mi > 25 || !['mark', 'attendance'].includes(type)) {
                    showToastApp('Could not identify the selected mark'); return;
                }
                const oldValue = String(modal.dataset.old ?? '');
                const newValue = String(Number(valueInput));
                const data = getDataForMode(type);
                const marks = Array.isArray(data[sid]) ? data[sid].slice() : Array(26).fill('');
                marks[mi] = newValue; data[sid] = marks;
                if (type === 'mark') saveMarksData(data); else saveAttendanceData(data);
                saveCellChangeLog(sid, mi, type, oldValue, newValue, reason);
                modal.classList.remove('active');
                delete modal.dataset.sid; delete modal.dataset.mi; delete modal.dataset.type; delete modal.dataset.old; delete modal.dataset.permission;
                renderAttendanceTable(currentClass);
                showToastApp(type === 'mark' ? 'Mark updated' : 'Attendance updated');
            };
            return modal;
        }
        function openUpdatedRecords(type) { setTimeout(fhSyncBackHistory, 0);
            const activeClassNum = Number(getActiveAttendanceClass() || currentClass || 0);
            const activeClassStudentIds = new Set(classStudentsOf(activeClassNum).map(st => String(st.id)));
            const log = getCellChangeLog();
            const grouped = new Map();
            Object.values(log).forEach(value => {
                if (!Array.isArray(value)) return;
                value.filter(item => {
                    if (!item || item.type !== type) return false;
                    const itemClass = Number(item.classNum || 0);
                    if (itemClass > 0) return itemClass === activeClassNum;
                    return activeClassStudentIds.has(String(item.studentId));
                }).forEach(item => {
                    const id = String(item.studentId);
                    if (!grouped.has(id)) grouped.set(id, []);
                    grouped.get(id).push(item);
                });
            });
            const studentsList = [...grouped.entries()].map(([id, records]) => ({
                id, name: records[0].studentName || id, records
            })).sort((a,b) => a.name.localeCompare(b.name, undefined, {sensitivity:'base'}));
            let modal = document.getElementById('updated-records-modal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'updated-records-modal';
                modal.className = 'fri-modal';
                modal.style.zIndex = '510';
                modal.innerHTML = `<div class="fri-modal-content">
                    <div class="flex items-center justify-between mb-5"><h3 id="updated-records-title" class="text-xl font-bold text-white">Updated Records</h3><button id="updated-records-close" class="text-gray-300 text-3xl px-2" aria-label="Close">×</button></div>
                    <div id="updated-records-list"></div><div id="updated-records-detail" class="hidden"></div>
                </div>`;
                document.body.appendChild(modal);
                modal.querySelector('#updated-records-close').onclick = () => modal.classList.remove('active');
            }
            modal.querySelector('#updated-records-title').textContent = type === 'mark' ? 'Updated Mark' : 'Updated Attendance';
            const list = modal.querySelector('#updated-records-list');
            const detail = modal.querySelector('#updated-records-detail');
            detail.classList.add('hidden'); list.classList.remove('hidden');
            if (!studentsList.length) {
                list.innerHTML = `<p class="text-gray-300 text-center py-10">No updated students yet.</p>`;
            } else {
                list.innerHTML = studentsList.map(st => `<button type="button" data-student-id="${escapeHTML(st.id)}" class="w-full text-left px-4 py-4 mb-2 rounded-xl bg-gray-800 border border-gray-700 text-white font-semibold flex justify-between items-center"><span>${escapeHTML(st.name)}</span><span class="text-xs text-gray-400">›</span></button>`).join('');
            }
            list.querySelectorAll('button[data-student-id]').forEach(btn => {
                btn.onclick = () => {
                    const chosen = studentsList.find(st => st.id === btn.dataset.studentId);
                    if (!chosen) return;
                    const records = chosen.records.slice().sort((x,y) => new Date(x.date)-new Date(y.date));
                    list.classList.add('hidden'); detail.classList.remove('hidden');
                    detail.innerHTML = `<button id="updated-records-back" class="text-indigo-300 text-sm mb-4">← Back to students</button><h4 class="font-bold text-white text-lg mb-4">${escapeHTML(chosen.name)}</h4>` +
                        records.map((r,i) => `<div class="rounded-xl bg-gray-800 border border-gray-700 p-4 mb-3">
                            <div class="text-xs text-gray-400 mb-2">${new Date(r.date).toLocaleString()}</div>
                            <div class="text-sm font-bold text-amber-300 mb-2">Update ${i+1}</div>
                            <p class="text-gray-100 text-sm whitespace-pre-wrap">${escapeHTML(r.reason || '')}</p>
                        </div>`).join('');
                    detail.querySelector('#updated-records-back').onclick = () => { detail.classList.add('hidden'); list.classList.remove('hidden'); };
                };
            });
            modal.classList.add('active');
        }
        function escapeHTML(value) {
            return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
        }

        function clearStudentNameErrors() {
            ['first-name-error','last-name-error'].forEach(id => {
                const el = document.getElementById(id);
                if (el) { el.textContent = ''; el.classList.add('hidden'); }
            });
            ['inp-first','inp-last'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.style.borderColor = '';
            });
        }
        function validateStudentName() {
            clearStudentNameErrors();
            const firstEl = document.getElementById('inp-first');
            const lastEl = document.getElementById('inp-last');
            const first = String(firstEl.value || '').trim();
            const last = String(lastEl.value || '').trim();
            if (!first || !last) return true; // Required-field validation handles blanks.
            const norm = value => value.toLocaleLowerCase().replace(/\s+/g, ' ').trim();
            // Only block an exact existing First Name + Last Name pair.
            // Matching just one name (or First Name === Last Name) is allowed.
            const duplicate = students.some(st => st.id !== editingStudentId &&
                norm(st.firstName || '') === norm(first) && norm(st.lastName || '') === norm(last));
            const message = duplicate ? 'This student is already registered.' : '';
            if (message) {
                [['first-name-error', firstEl], ['last-name-error', lastEl]].forEach(([id, input]) => {
                    const error = document.getElementById(id);
                    if (error) { error.textContent = message; error.classList.remove('hidden'); }
                    input.style.borderColor = '#ef4444';
                });
                return false;
            }
            return true;
        }

        function goToStep(step) {
            if (step === 1) {
                document.getElementById('form-step-1').classList.remove('hidden');
                document.getElementById('form-step-2').classList.add('hidden');
                return;
            }
            const stepOneFields = [
                ['inp-church', 'Church Name'], ['inp-christ', 'Christ Name'],
                ['inp-first', 'First Name'], ['inp-last', 'Last Name']
            ];
            let firstMissing = null;
            stepOneFields.forEach(([id, label]) => {
                const el = document.getElementById(id);
                if (!el) return;
                if (!String(el.value || '').trim()) {
                    el.placeholder = `Please enter ${label}`;
                    el.classList.add('validation-placeholder');
                    el.style.borderColor = '#ef4444';
                    if (!firstMissing) firstMissing = el;
                } else {
                    el.placeholder = '';
                    el.classList.remove('validation-placeholder');
                    el.style.borderColor = '';
                }
            });
            if (firstMissing) { firstMissing.focus(); return; }
            if (!validateStudentName()) { document.getElementById('inp-first').focus(); return; }
            document.getElementById('form-step-1').classList.add('hidden');
            document.getElementById('form-step-2').classList.remove('hidden');
        }
        function handleImageSelect(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = (e) => { base64Image = e.target.result; document.getElementById('img-preview').src = base64Image; document.getElementById('img-preview-box').classList.remove('hidden'); document.getElementById('img-preview-box').classList.add('flex'); }; reader.readAsDataURL(file); }
        let editingStudentId = null;
        function toggleSexPicker(e) {
            if (e) e.stopPropagation();
            const picker = document.getElementById('sex-picker');
            if (picker) picker.classList.toggle('hidden');
        }
        function chooseSex(value, e) {
            if (e) e.stopPropagation();
            const field = document.getElementById('inp-sex');
            if (field) { field.value = value; field.placeholder = ''; field.classList.remove('validation-placeholder'); field.style.borderColor = ''; }
            const picker = document.getElementById('sex-picker');
            if (picker) picker.classList.add('hidden');
        }
        function toggleStudentActions() {
            const actions = document.getElementById('student-more-actions');
            if (actions) {
                const opening = actions.classList.contains('hidden');
                actions.classList.toggle('hidden');
                actions.classList.toggle('flex', opening);
            }
        }
        function editCurrentStudent() {
            const student = students.find(st => st.id === currentStudentId);
            if (!student) return;
            editingStudentId = student.id;
            clearStudentNameErrors();
            document.getElementById('inp-church').value = student.churchName || 'Fre Haymanot';
            document.getElementById('inp-christ').value = student.christName || '';
            document.getElementById('inp-first').value = student.firstName || '';
            document.getElementById('inp-last').value = student.lastName || '';
            document.getElementById('inp-age').value = student.age || '';
            document.getElementById('inp-sex').value = student.sex || '';
            document.getElementById('inp-phone').value = student.phone || '';
            document.getElementById('inp-emer-name').value = student.emerName || '';
            document.getElementById('inp-emer-phone').value = student.emerPhone || '';
            document.getElementById('inp-class').value = student.className || '';
            restoreAttendanceGroupSelection(student.attendanceGroup || '');
            base64Image = student.pic || null;
            const previewBox = document.getElementById('img-preview-box');
            if (student.pic) {
                document.getElementById('img-preview').src = student.pic;
                previewBox.classList.remove('hidden'); previewBox.classList.add('flex');
            } else {
                document.getElementById('img-preview').src = '';
                previewBox.classList.add('hidden'); previewBox.classList.remove('flex');
            }
            document.querySelector('#view-new-root h2').innerText = 'Edit Student';
            const cancelBtn = document.getElementById('edit-cancel-btn');
            if (cancelBtn) cancelBtn.classList.remove('hidden');
            const finishBtn = document.querySelector('#form-step-2 button[onclick="finishRegistration()"]');
            if (finishBtn) finishBtn.innerText = 'Save Changes';
            document.getElementById('form-step-1').classList.remove('hidden');
            document.getElementById('form-step-2').classList.add('hidden');
            showView('new-root');
        }

        function cancelEditStudent() {
            const studentId = editingStudentId || currentStudentId;
            editingStudentId = null;
            base64Image = null;
            document.querySelector('#view-new-root h2').innerText = 'Register';
            const finishBtn = document.querySelector('#form-step-2 button[onclick="finishRegistration()"]');
            if (finishBtn) finishBtn.innerText = 'Finish';
            const cancelBtn = document.getElementById('edit-cancel-btn');
            if (cancelBtn) cancelBtn.classList.add('hidden');
            document.getElementById('form-step-1').classList.remove('hidden');
            document.getElementById('form-step-2').classList.add('hidden');
            const sexPicker = document.getElementById('sex-picker');
            const classPicker = document.getElementById('class-picker');
            if (sexPicker) sexPicker.classList.add('hidden');
            if (classPicker) classPicker.classList.add('hidden');
            if (studentId) openStudentDetail(studentId);
            else showView('home-root');
        }

        function toggleClassPicker(e) {
            if (e) e.stopPropagation();
            const picker = document.getElementById('class-picker');
            if (picker) picker.classList.toggle('hidden');
        }
        function chooseClass(n, e) {
            if (e) e.stopPropagation();
            const field = document.getElementById('inp-class');
            if (field) { field.value = `Class ${n}`; field.placeholder = ''; field.classList.remove('validation-placeholder'); field.style.borderColor = ''; }
            const picker = document.getElementById('class-picker');
            if (picker) picker.classList.add('hidden');
        }
        const ATTENDANCE_GROUP_CLASS = { 'የወጣቶች': 9, 'ማእከላዊያን': 10, 'ታዳጊ': 11 };
        function attendanceGroupClassNumber(group) {
            const g = String(group || '').replace(/\s+/g, ' ').trim();
            if (g === 'የወጣቶች' || g === 'ወጣቶች') return 9;
            if (g === 'ማእከላዊያን' || g === 'ማእከላውያን' || g === 'ማእከላዋያን' || g === 'ማዕከላዊያን' || g === 'ማዕከላውያን' || g === 'ማዕከላዋያን') return 10;
            if (g === 'ታዳጊ' || g === 'ታዳጊዎች') return 11;
            return Number(ATTENDANCE_GROUP_CLASS[g] || 0);
        }
        function normalizeAttendanceGroupLabel(group) {
            const n = attendanceGroupClassNumber(group);
            return n === 9 ? 'የወጣቶች' : n === 10 ? 'ማእከላዊያን' : n === 11 ? 'ታዳጊ' : String(group || '').trim();
        }
        function attendanceBucketForStudent(student) { return attendanceGroupClassNumber(student && student.attendanceGroup) || Number(getCleanClassNumber(student && student.className) || 0); }
        function attendanceBucketLabel(classNum) { const n = Number(classNum); return n === 9 ? 'የወጣቶች' : n === 10 ? 'ማእከላዊያን' : n === 11 ? 'ታዳጊ' : `Class ${n}`; }
        function chooseAttendanceGroup(group, e) {
            if (e) e.stopPropagation();
            selectedAttendanceGroup = Object.prototype.hasOwnProperty.call(ATTENDANCE_GROUP_CLASS, group) ? group : '';
            document.querySelectorAll('#attendance-group-picker [data-group]').forEach(btn => {
                const active = btn.dataset.group === selectedAttendanceGroup;
                btn.style.background = active ? '#4f46e5' : '#131b2b';
                btn.style.borderColor = active ? '#a5b4fc' : 'rgba(255, 255, 255, 0.14)';
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            if (selectedAttendanceGroup) {
                const err = document.getElementById('attendance-group-error');
                if (err) { err.textContent = ''; err.classList.add('hidden'); }
            }
        }
        function restoreAttendanceGroupSelection(group) {
            selectedAttendanceGroup = group || '';
            chooseAttendanceGroup(selectedAttendanceGroup);
            const err = document.getElementById('attendance-group-error');
            if (err) { err.textContent = ''; err.classList.add('hidden'); }
        }
        document.addEventListener('click', () => {
            const picker = document.getElementById('class-picker');
            if (picker) picker.classList.add('hidden');
            const sexPicker = document.getElementById('sex-picker');
            if (sexPicker) sexPicker.classList.add('hidden');
        });
        function validateRegistrationFields() {
            const stepOneIds = new Set(['inp-church', 'inp-christ', 'inp-first', 'inp-last']);
            const fields = [
                ['inp-church','Church Name'], ['inp-christ','Christ Name'],
                ['inp-first','First Name'], ['inp-last','Last Name'],
                ['inp-age','Age'], ['inp-sex','Sex'], ['inp-phone','Phone'],
                ['inp-emer-name','Emergency Name'], ['inp-emer-phone','Emergency Phone'],
                ['inp-class','Class']
            ];
            let firstMissing = null;
            fields.forEach(([id, label]) => {
                const el = document.getElementById(id);
                if (!el) return;
                if (!String(el.value || '').trim()) {
                    el.placeholder = id === 'inp-class' ? 'Please choose Class' : (id === 'inp-sex' ? 'Please choose Sex' : `Please enter ${label}`);
                    el.classList.add('validation-placeholder');
                    el.style.borderColor = '#ef4444';
                    if (!firstMissing) firstMissing = el;
                } else {
                    el.placeholder = '';
                    el.classList.remove('validation-placeholder');
                    el.style.borderColor = '';
                }
            });
            const hasGroup = attendanceGroupClassNumber(selectedAttendanceGroup) > 0;
            const groupErr = document.getElementById('attendance-group-error');
            if (!hasGroup) {
                document.querySelectorAll('#attendance-group-picker [data-group]').forEach(btn => {
                    btn.style.borderColor = '#ef4444';
                });
                if (groupErr) {
                    groupErr.textContent = 'Please select Attendance Group';
                    groupErr.classList.remove('hidden');
                }
            } else if (groupErr) {
                groupErr.textContent = '';
                groupErr.classList.add('hidden');
            }
            if (firstMissing) {
                if (stepOneIds.has(firstMissing.id)) {
                    const s1 = document.getElementById('form-step-1');
                    const s2 = document.getElementById('form-step-2');
                    if (s1) s1.classList.remove('hidden');
                    if (s2) s2.classList.add('hidden');
                } else if (firstMissing.id === 'inp-class') {
                    const picker = document.getElementById('class-picker');
                    if (picker) picker.classList.remove('hidden');
                } else if (firstMissing.id === 'inp-sex') {
                    const picker = document.getElementById('sex-picker');
                    if (picker) picker.classList.remove('hidden');
                }
                firstMissing.focus();
                return false;
            }
            if (!hasGroup) {
                const firstGroupBtn = document.querySelector('#attendance-group-picker [data-group]');
                if (firstGroupBtn) firstGroupBtn.focus();
                if (typeof showToastApp === 'function') showToastApp('Please select Attendance Group');
                return false;
            }
            return true;
        }


        document.addEventListener('input', (event) => { const el = event.target; if (el && el.matches('#inp-church, #inp-christ, #inp-first, #inp-last, #inp-age, #inp-sex, #inp-phone, #inp-emer-name, #inp-emer-phone, #inp-class')) { el.placeholder = ''; el.classList.remove('validation-placeholder'); if (!el.matches('#inp-first, #inp-last')) el.style.borderColor = ''; if (el.matches('#inp-first, #inp-last')) validateStudentName(); } });

        function finishRegistration() {
            // Keep validation errors inline; never let a duplicate or incomplete record enter the list.
            if (!validateRegistrationFields()) return;
            if (!attendanceGroupClassNumber(selectedAttendanceGroup)) return;
            if (!validateStudentName()) {
                const s1 = document.getElementById('form-step-1');
                const s2 = document.getElementById('form-step-2');
                if (s1) s1.classList.remove('hidden');
                if (s2) s2.classList.add('hidden');
                const first = document.getElementById('inp-first');
                if (first) first.focus();
                return;
            }

            const valueOf = id => (document.getElementById(id)?.value || '').trim();
            const cClass = valueOf('inp-class');
            const values = {
                churchName: valueOf('inp-church'),
                christName: valueOf('inp-christ'),
                firstName: valueOf('inp-first'),
                lastName: valueOf('inp-last'),
                age: valueOf('inp-age'),
                sex: valueOf('inp-sex'),
                phone: valueOf('inp-phone'),
                emerName: valueOf('inp-emer-name'),
                emerPhone: valueOf('inp-emer-phone'),
                className: cClass,
                attendanceGroup: selectedAttendanceGroup,
                pic: base64Image
            };

            let savedId;
            if (editingStudentId) {
                savedId = editingStudentId;
                const index = students.findIndex(st => String(st.id) === String(savedId));
                if (index < 0) {
                    showToastApp('Student record not found. Please reopen Edit ID.');
                    return;
                }
                // Update only after duplicate validation has passed.
                const prevStudent = students[index];
                const oldCls = getCleanClassNumber(prevStudent.className);
                const newCls = getCleanClassNumber(values.className);
                const oldGrp = attendanceGroupClassNumber(prevStudent.attendanceGroup);
                const newGrp = attendanceGroupClassNumber(values.attendanceGroup);
                students[index] = { ...prevStudent, ...values };
                if (fbReady && navigator.onLine && (oldCls !== newCls || oldGrp !== newGrp)) {
                    const moveDeletes = {};
                    if (oldCls && oldCls !== newCls) moveDeletes['studentIndexByClass/' + oldCls + '/' + String(savedId)] = null;
                    if (oldGrp >= 9 && oldGrp <= 11 && oldGrp !== newGrp) moveDeletes['studentIndexByClass/' + oldGrp + '/' + String(savedId)] = null;
                    if (Object.keys(moveDeletes).length) fb.update(fb.ref(fb.db), moveDeletes).catch(() => {});
                }
            } else {
                // Recheck exact full-name pair immediately before insertion.
                const norm = v => String(v || '').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
                const duplicate = students.some(st => norm(st.firstName) === norm(values.firstName) && norm(st.lastName) === norm(values.lastName));
                if (duplicate) {
                    validateStudentName();
                    document.getElementById('inp-first')?.focus();
                    return;
                }
                savedId = 'STU-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(Math.random() * 1000);
                let startMark = 1;
                try { startMark = nextIncompleteMarkOfClass(getCleanClassNumber(cClass)) || 1; } catch (e) { console.warn('Could not calculate starting mark:', e); }
                students.push({ id: savedId, ...values, startMark });
            }

            // Persist synchronously to local storage first; cloud sync is queued separately.
            try { persistStudents(); }
            catch (saveError) {
                console.error('Local student save error:', saveError);
                showToastApp('Could not save student locally. Please check device storage.');
                return;
            }

            // The record is saved. Navigation/rendering errors must not be reported as save failures.
            editingStudentId = null;
            base64Image = null;
            try {
                document.querySelector('#view-new-root h2').innerText = 'Register';
                const cancelBtn = document.getElementById('edit-cancel-btn');
                if (cancelBtn) cancelBtn.classList.add('hidden');
                const finishBtn = document.querySelector('#form-step-2 button[onclick="finishRegistration()"]');
                if (finishBtn) finishBtn.innerText = 'Finish';
                ['inp-christ', 'inp-first', 'inp-last', 'inp-age', 'inp-sex', 'inp-phone', 'inp-emer-name', 'inp-emer-phone', 'inp-class'].forEach(id => {
                    const el = document.getElementById(id);
                    if (el) { el.value = ''; el.placeholder = ''; el.classList.remove('validation-placeholder'); el.style.borderColor = ''; }
                });
                const churchEl = document.getElementById('inp-church');
                if (churchEl) { churchEl.value = 'Fre Haymanot'; churchEl.placeholder = ''; churchEl.classList.remove('validation-placeholder'); churchEl.style.borderColor = ''; }
                ['inp-file', 'inp-camera'].forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.value = '';
                });
                ['sex-picker', 'class-picker'].forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.classList.add('hidden');
                });
                const groupErr = document.getElementById('attendance-group-error');
                if (groupErr) { groupErr.textContent = ''; groupErr.classList.add('hidden'); }
                document.querySelectorAll('#attendance-group-picker [data-group]').forEach(btn => { btn.style.borderColor = ''; });
                clearStudentNameErrors();
                restoreAttendanceGroupSelection('');
                const previewBox = document.getElementById('img-preview-box');
                if (previewBox) { previewBox.classList.add('hidden'); previewBox.classList.remove('flex'); }
                const preview = document.getElementById('img-preview');
                if (preview) preview.src = '';
                if (typeof goToStep === 'function') goToStep(1);
                if (!values.firstName) return;
                showToastApp('Student saved successfully');
                openStudentDetail(savedId);
            } catch (displayError) {
                console.error('Student saved, but ID page display failed:', displayError);
                showToastApp('Student saved. Please open the student from the list.');
                try { showView('home-root'); } catch (_) {}
            }
        }
        function getCleanClassNumber(str) { if (str === null || str === undefined) return ''; const match = String(str).match(/\d+/); return match ? match[0] : ''; }
        function getActiveAttendanceMode() { const body = document.getElementById('attendance-table-body'); return body && body.dataset.mode ? body.dataset.mode : attendanceMode; }
        function getActiveAttendanceClass() { const body = document.getElementById('attendance-table-body'); return body && body.dataset.activeClass ? Number(body.dataset.activeClass) : Number(currentClass); }

        let videoStream = null, camInterval = null;
        const cameraModal = document.getElementById('camera-modal');
        const cameraFeed = document.getElementById('camera-feed');
        const cameraCanvas = document.getElementById('camera-canvas');

        async function openCam() {
            cameraModal.classList.add('active');
            const navBar = document.getElementById('bottom-nav-bar');
            if (navBar) navBar.classList.add('hidden');
            if (typeof fhSyncBackHistory === 'function') fhSyncBackHistory();
            try {
                if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                    throw { name: 'Unsupported' };
                }
                let stream = null;
                try {
                    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } });
                } catch (e1) {
                    try { stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } }); }
                    catch (e2) { throw e2; }
                }
                videoStream = stream; cameraFeed.srcObject = stream;
                await cameraFeed.play(); scanCam(); updateScanBtnUI();
                return true;
            } catch (e) {
                let msg = 'Camera error';
                if (e.name === 'NotAllowedError') msg = 'Camera permission denied';
                else if (e.name === 'NotFoundError') msg = 'No camera found';
                else if (e.name === 'NotReadableError') msg = 'Camera in use by another app';
                else if (e.name === 'Unsupported') msg = 'Camera not supported in this browser';
                else msg = e.message || msg;
                cameraModal.classList.remove('active');
                if (navBar) navBar.classList.remove('hidden');
                showModal('Camera Error', msg);
                updateScanBtnUI();
                return false;
            }
        }
        function closeCam() {
            if (videoStream) { videoStream.getTracks().forEach(t => t.stop()); videoStream = null; }
            cameraModal.classList.remove('active');
            if (camInterval) clearInterval(camInterval);
            const navBar = document.getElementById('bottom-nav-bar');
            if (navBar) navBar.classList.remove('hidden');
            updateScanBtnUI();
        }
        // Decode across the complete source image (no QR-only crop). Try the original pixels,
        // alternate inversion handling, and a contrast-enhanced full-frame pass for printed IDs.
        function decodeQrFromCanvas(sourceCanvas) {
            const w = sourceCanvas.width, h = sourceCanvas.height;
            if (!w || !h) return null;
            const work = document.createElement('canvas');
            work.width = w; work.height = h;
            const cx = work.getContext('2d', { willReadFrequently: true });
            cx.drawImage(sourceCanvas, 0, 0, w, h);
            const attempts = [];
            const original = cx.getImageData(0, 0, w, h);
            attempts.push(original);
            const enhanced = cx.createImageData(w, h);
            for (let i = 0; i < original.data.length; i += 4) {
                const gray = Math.round(original.data[i] * .299 + original.data[i+1] * .587 + original.data[i+2] * .114);
                const v = gray < 150 ? 0 : 255;
                enhanced.data[i] = enhanced.data[i+1] = enhanced.data[i+2] = v;
                enhanced.data[i+3] = original.data[i+3];
            }
            attempts.push(enhanced);
            for (const data of attempts) {
                const result = jsQR(data.data, w, h, { inversionAttempts: 'attemptBoth' });
                if (result && result.data) return result;
            }
            return null;
        }

        function scanCam() {
            if (camInterval) clearInterval(camInterval);
            const ctx = cameraCanvas.getContext('2d');
            camInterval = setInterval(() => {
                if (!cameraModal.classList.contains('active') || !videoStream) { clearInterval(camInterval); return; }
                if (camLock) return;
                if (cameraFeed.readyState === cameraFeed.HAVE_ENOUGH_DATA) {
                    cameraCanvas.height = cameraFeed.videoHeight; cameraCanvas.width = cameraFeed.videoWidth;
                    ctx.drawImage(cameraFeed, 0, 0, cameraCanvas.width, cameraCanvas.height);
                    const img = ctx.getImageData(0, 0, cameraCanvas.width, cameraCanvas.height);
                    const code = decodeQrFromCanvas(cameraCanvas);
                    if (code) {
                        camLock = true;
                        const d = handleQR(code.data);
                        setTimeout(() => { camLock = false; }, d || 1000);
                    }
                }
            }, 400);
        }

        function showCamToast(msg) {
            const toast = document.getElementById('cam-toast');
            toast.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => { toast.classList.remove('show'); }, 1500);
        }

        function handleQR(text) {
            const match = String(text).match(/ID:\s*([A-Z0-9-]+)/);
            if (!match) { notify('Invalid QR code'); return 1000; }
            const st = students.find(x => x.id === match[1]);
            if (!st) { notify('Student not found!'); return 1000; }
            const sess = currentClass != null ? scanSessions[currentClass] : null;
            if (!sess) { notify('No active scan session'); return 1000; }
            const actualClass = Number(getCleanClassNumber(st.className));
            const groupClass = attendanceGroupClassNumber(st.attendanceGroup);
            const matchesSession = Number(sess.classNum) >= 9 && Number(sess.classNum) <= 11 ? groupClass === Number(sess.classNum) : actualClass === Number(sess.classNum);
            if (!matchesSession) {
                notify(`${st.firstName} is not in ${attendanceBucketLabel(sess.classNum)}`);
                return 1200;
            }
            const d = getAttendanceData(); // QR scanner records Attendance separately from manual Marks
            if (!d[st.id]) d[st.id] = Array(26).fill('');
            const idx = sess.mark - 1;
            if (sess.scanned[st.id] || (d[st.id][idx] || '') !== '') {
                notify(`Duplicate! ${st.firstName} already marked M${sess.mark}`);
                return 1000;
            }
            // Start the class timer only after the first valid QR scan is recorded.
            if (!sess.end) {
                sess.duration = Number(sess.duration) || getClassDuration(sess.classNum);
                sess.startedAt = Date.now();
                sess.end = sess.startedAt + sess.duration * 1000;
                startCountdownUI(sess);
                persistSession();
                updateScanBtnUI();
            }
            const duration = Number(sess.duration) || getClassDuration(sess.classNum);
            const rem = Math.max(0, (sess.end - Date.now()) / 1000);
            let score = 1;
            if (duration === 3600) score = rem >= 2400 ? 5 : (rem >= 1200 ? 3 : 1);
            else score = rem >= 5400 ? 5 : (rem >= 3600 ? 3 : 1);
            d[st.id][idx] = String(score);
            saveAttendanceData(d);
            sess.scanned[st.id] = 1;
            persistSession();
            if ('vibrate' in navigator) navigator.vibrate(300);
            updateMarkCellUI(st.id, sess.mark, String(score), null, 'attendance');
            notify(`Mark ${sess.mark}: Score ${score} \u2014 ${st.firstName} ${st.lastName}`);
            return 1500;
        }

        document.getElementById('qr-hidden-input').onchange = async e => {
            const file = e.target.files[0]; if (!file) return;
            const url = URL.createObjectURL(file);
            const imgEl = document.getElementById('process-image');
            imgEl.src = url;
            imgEl.onload = async () => {
                try {
                    let text = null;
                    const cv = document.createElement('canvas'), cx = cv.getContext('2d');
                    cv.width = imgEl.naturalWidth; cv.height = imgEl.naturalHeight;
                    cx.drawImage(imgEl, 0, 0);
                    const code = decodeQrFromCanvas(cv);
                    if (code && code.data) text = code.data.trim();
                    URL.revokeObjectURL(url);
                    e.target.value = "";
                    if (!text) { showCamToast('No QR found in image'); return; }
                    handleQR(text);
                } catch(err) { showCamToast('Error processing image'); URL.revokeObjectURL(url); e.target.value = ""; }
            };
        };

        // ============================================================
        //   ID DOWNLOAD — canvas compositor (ID_LAYOUT drawn on top)
        //   When the ID download is made, the existing layout content
        //   (churchName at top, class, photo, details / emergency + QR)
        //   is rendered ON TOP of the template image.
        // ============================================================
        const ID_CHURCH_TITLE = 'Mekane semaet K/Estifanos Betekrstiyan fre Haymanot S/T/Bet';
        const ID_CARD_W = 768, ID_CARD_H = 480, ID_S = 2, ID_EXPORT_SCALE = 4;

        function loadImgSafe(src) { return new Promise(res => { if (!src) return res(null); const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; }); }
        function svgToImg(svgEl, targetW, targetH) {
            return new Promise(res => {
                if (!svgEl) return res(null);
                try {
                    const clone = svgEl.cloneNode(true);
                    const origW = parseFloat(clone.getAttribute('width')) || ID_LAYOUT.qrCode.width;
                    const origH = parseFloat(clone.getAttribute('height')) || ID_LAYOUT.qrCode.height;
                    if (!clone.getAttribute('viewBox')) clone.setAttribute('viewBox', '0 0 ' + origW + ' ' + origH);
                    clone.setAttribute('preserveAspectRatio', 'xMidYMid meet');
                    const outW = Math.max(1, Math.round(targetW || origW * ID_EXPORT_SCALE));
                    const outH = Math.max(1, Math.round(targetH || origH * ID_EXPORT_SCALE));
                    clone.setAttribute('width', String(outW));
                    clone.setAttribute('height', String(outH));
                    clone.removeAttribute('style');
                    let s = new XMLSerializer().serializeToString(clone);
                    if (s.indexOf('xmlns=') === -1) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
                    const im = new Image();
                    im.onload = () => res(im); im.onerror = () => res(null);
                    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
                } catch (e) { res(null); }
            });
        }
        function roundRectPath(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
        // Make the QR SVG fully scalable: viewBox lets the svg shrink/grow inside its
        // container box (mini page display, full preview, download canvas) without
        // ever clipping or moving. Uses the SVG's own coordinate size.
        function ensureQrViewBox(svgEl) {
            if (!svgEl) return;
            const w = parseFloat(svgEl.getAttribute('width')) || ID_LAYOUT.qrCode.width;
            const h = parseFloat(svgEl.getAttribute('height')) || ID_LAYOUT.qrCode.height;
            if (!svgEl.getAttribute('viewBox')) svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
            svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
            svgEl.style.width = '100%'; svgEl.style.height = '100%'; svgEl.style.display = 'block';
        }
        function wrapTextLines(ctx, text, maxWidth) {
            const words = String(text).split(/\s+/).filter(Boolean); const lines = []; let line = '';
            words.forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxWidth && line) { lines.push(line); line = w; } else line = t; });
            if (line) lines.push(line); return lines;
        }
        function truncateToWidth(ctx, text, maxWidth) {
            let t = String(text ?? '');
            if (ctx.measureText(t).width <= maxWidth) return t;
            while (t.length > 1 && ctx.measureText(t + '\u2026').width > maxWidth) t = t.slice(0, -1);
            return t + '\u2026';
        }
        function drawImageCover(ctx, img, x, y, w, h) {
            const s = Math.max(w / img.width, h / img.height);
            const sw = w / s, sh = h / s;
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
        }
        function drawImageSharp(ctx, img, x, y, w, h, outScale = ID_EXPORT_SCALE) {
            const srcW = img.naturalWidth || img.width || 0;
            const srcH = img.naturalHeight || img.height || 0;
            const dx = Math.round(x * outScale);
            const dy = Math.round(y * outScale);
            const targetW = Math.max(1, Math.round(w * outScale));
            const targetH = Math.max(1, Math.round(h * outScale));
            const drawOnPhys = (src, sw, sh) => {
                ctx.save();
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                if (sw && sh) ctx.drawImage(src, 0, 0, sw, sh, dx, dy, targetW, targetH);
                else ctx.drawImage(src, dx, dy, targetW, targetH);
                ctx.restore();
            };
            if (!srcW || !srcH || (srcW <= targetW * 2 && srcH <= targetH * 2)) {
                drawOnPhys(img, srcW, srcH);
                return;
            }
            try {
                let curW = srcW, curH = srcH;
                let srcCanvas = img;
                while (curW * 0.5 > targetW && curH * 0.5 > targetH) {
                    const nextW = Math.max(targetW, Math.round(curW * 0.5));
                    const nextH = Math.max(targetH, Math.round(curH * 0.5));
                    const step = document.createElement('canvas');
                    step.width = nextW;
                    step.height = nextH;
                    const sctx = step.getContext('2d');
                    sctx.imageSmoothingEnabled = true;
                    sctx.imageSmoothingQuality = 'high';
                    sctx.drawImage(srcCanvas, 0, 0, curW, curH, 0, 0, nextW, nextH);
                    srcCanvas = step;
                    curW = nextW;
                    curH = nextH;
                }
                drawOnPhys(srcCanvas, curW, curH);
            } catch (e) {
                drawOnPhys(img, 0, 0);
            }
        }
        function paintFallbackFace(ctx, isBack) {
            const g = ctx.createLinearGradient(0, 0, 0, ID_CARD_H);
            g.addColorStop(0, '#ffffff'); g.addColorStop(1, isBack ? '#f8fafc' : '#eef2ff');
            ctx.fillStyle = g; ctx.fillRect(0, 0, ID_CARD_W, ID_CARD_H);
            const acc = ctx.createLinearGradient(0, 0, ID_CARD_W, 0);
            acc.addColorStop(0, '#1e3a8a'); acc.addColorStop(0.5, '#4f46e5'); acc.addColorStop(1, '#9333ea');
            ctx.fillStyle = acc; ctx.fillRect(0, 0, ID_CARD_W, 10);
            ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, ID_CARD_W - 2, ID_CARD_H - 2);
        }

        async function composeIDFace(student, side, qrSvgEl, layout = ID_LAYOUT) {
            const L = layout, S = ID_S, W = ID_CARD_W, H = ID_CARD_H, OUT_S = ID_EXPORT_SCALE;
            const cv = document.createElement('canvas'); cv.width = W * OUT_S; cv.height = H * OUT_S;
            const ctx = cv.getContext('2d');
            ctx.scale(OUT_S, OUT_S);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            roundRectPath(ctx, 0, 0, W, H, 32); ctx.save(); ctx.clip();
            const tpl = await loadLocalImg(ID_TPL_FILES[side]);
            if (tpl) drawImageCover(ctx, tpl, 0, 0, W, H); else paintFallbackFace(ctx, side === 'back');
            const churchFontSize = Math.max(1, parseFloat(L.churchName.fontSize) || 13);
            const churchFontWeight = L.churchName.fontWeight || '800';
            const detailsFontSize = Math.max(1, parseFloat(L.detailsText.fontSize) || 11);
            const detailsFontWeight = L.detailsText.fontWeight || '600';
            const emergencyFontSize = Math.max(1, parseFloat(L.emergencyText.fontSize) || 11);
            const emergencyLabelFontSize = Math.max(1, parseFloat(L.emergencyText.labelFontSize) || 10);
            const emergencyFontWeight = L.emergencyText.fontWeight || '600';
            // Read the latest numeric offsets from the selected layout during each PNG render.
            const px = (obj, key) => { const n = parseFloat(obj && obj[key]); return Number.isFinite(n) ? n : 0; };
            try { await Promise.all([
                document.fonts.load(`${churchFontWeight} ${churchFontSize * S}px Inter`),
                document.fonts.load(`${detailsFontWeight} ${detailsFontSize * S}px Inter`),
                document.fonts.load(`${emergencyFontWeight} ${emergencyFontSize * S}px Inter`),
                document.fonts.load(`${emergencyFontWeight} ${emergencyLabelFontSize * S}px Inter`)
            ]); } catch (e) {}
            ctx.textBaseline = 'top';

            if (side === 'front') {
                const PAD = 32;
                ctx.textAlign = 'left';
                ctx.font = `${churchFontWeight} ${churchFontSize * S}px Inter, sans-serif`;
                ctx.letterSpacing = '1.5px';
                ctx.fillStyle = L.churchName.color;
                let y = PAD + px(L.churchName, 'marginTop') * S;
                const lhC = churchFontSize * S * 1.2;
                const LPHeader = getLogoPos('front', L);
                const logoHeaderS = LPHeader.size * S;
                const headerLogoW = ID_LOGO_IMG ? logoHeaderS + 10 * S : 0;
                const churchLeft = PAD + px(L.churchName, 'marginLeft') * S;
                const churchRight = PAD + px(L.churchName, 'marginRight') * S;
                if (ID_LOGO_IMG) {
                    const ir = Math.min(logoHeaderS / ID_LOGO_IMG.naturalWidth, logoHeaderS / ID_LOGO_IMG.naturalHeight);
                    drawImageSharp(ctx, ID_LOGO_IMG, churchLeft + LPHeader.dx * S, y + LPHeader.dy * S, ID_LOGO_IMG.naturalWidth * ir, ID_LOGO_IMG.naturalHeight * ir, OUT_S);
                }
                const titleX = churchLeft + headerLogoW;
                const titleW = Math.max(20, W - PAD - churchRight - titleX);
                wrapTextLines(ctx, ID_CHURCH_TITLE, titleW).forEach(ln => { ctx.fillText(ln, titleX, y); y += lhC; });
                ctx.letterSpacing = '0px';
                const headerBottom = y + px(L.churchName, 'marginBottom') * S;

                // LEFT: all fields (Full Name, Age, Phone, Sex, Class) —
                // RIGHT: circular photo with a dotted yellow ring (yellow line dot circle).
                const rows = [
                    ['Full Name :', `${student.firstName || ''} ${student.lastName || ''}`.trim() || 'N/A', L.detailsText],
                    ['Age :', student.age || 'N/A', L.detailsText],
                    ['Phone :', student.phone || 'N/A', L.detailsText],
                    ['Sex :', student.sex || 'N/A', L.detailsText],
                    ['Class :', student.className || 'N/A', L.detailsText]
                ];
                const rowGap = 4 * S;
                const rowMetrics = rows.map(r => {
                    const style = r[2] || L.detailsText;
                    const fs = Math.max(1, parseFloat(style.fontSize) || detailsFontSize);
                    const isDetailsBlock = style === L.detailsText;
                    return { style, fs, top: isDetailsBlock ? 0 : px(style, 'marginTop') * S, bottom: isDetailsBlock ? 0 : px(style, 'marginBottom') * S, height: fs * S * 1.5 };
                });
                const detailsH = rowMetrics.reduce((sum, m) => sum + m.top + m.height + m.bottom, 0) + (rows.length - 1) * rowGap;
                // 3.png mini logo above Full Name (top of the left details column)
                const LPF = getLogoPos('front', L);
                const logoBoxS = LPF.size * S;
                const logoH = 0;
                const colH = detailsH;
                const ringGap = (parseFloat(L.profilePic.ringGap) || 4) * S;
                const ringW = (parseFloat(L.profilePic.border) || 3) * S;
                const photoS = parseInt(L.profilePic.width) * S;
                const wrapS = photoS + 2 * (ringGap + ringW);
                const blockH = Math.max(wrapS, colH);
                const zoneTop = headerBottom + 8, zoneBottom = H - PAD;
                const blockY = zoneTop + Math.max((zoneBottom - zoneTop - blockH) / 2, 0) - 65 * S;

                const picImg = await loadImgSafe(student.pic);
                const wrapX = W - PAD - wrapS - px(L.profilePic, 'marginRight') * S + px(L.profilePic, 'marginLeft') * S;
                const wrapY = blockY + (blockH - wrapS) / 2 + px(L.profilePic, 'marginTop') * S - px(L.profilePic, 'marginBottom') * S;
                const picX = wrapX + ringGap + ringW, picY = wrapY + ringGap + ringW;
                const pcx = picX + photoS / 2, pcy = picY + photoS / 2;
                ctx.save(); ctx.beginPath(); ctx.arc(pcx, pcy, photoS / 2, 0, Math.PI * 2); ctx.clip();
                if (picImg) drawImageCover(ctx, picImg, picX, picY, photoS, photoS);
                else {
                    ctx.fillStyle = '#e5e7eb'; ctx.fillRect(picX, picY, photoS, photoS);
                    ctx.fillStyle = '#6b7280'; ctx.font = `800 ${64}px Inter, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText((student.firstName || '?').charAt(0), pcx, pcy);
                    ctx.textBaseline = 'top';
                }
                ctx.restore();
                const ringColor = (String(L.profilePic.border).match(/#[0-9a-fA-F]{3,8}/) || ['#facc15'])[0];
                const ringStyle = (String(L.profilePic.borderStyle || '').match(/dotted|dashed|solid/) || String(L.profilePic.border).match(/dotted|dashed|solid/) || ['dotted'])[0];
                ctx.beginPath(); ctx.arc(pcx, pcy, photoS / 2 + ringGap + ringW / 2, 0, Math.PI * 2);
                ctx.strokeStyle = ringColor; ctx.lineWidth = ringW;
                if (ringStyle === 'dashed') { ctx.setLineDash([ringW * 2.5, ringW * 1.6]); ctx.lineCap = 'butt'; }
                else if (ringStyle === 'dotted') { ctx.setLineDash([0.1, ringW * 3]); ctx.lineCap = 'round'; }
                ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt';

                const detX = PAD + px(L.detailsText, 'marginLeft') * S;
                const detRight = px(L.detailsText, 'marginRight') * S;
                const labW = (parseFloat(L.detailsText.labelWidth) || 80) * S;
                const valX = detX + labW, valMaxW = Math.max(10, wrapX - 24 - detRight - valX);
                const colTop = blockY + (blockH - colH) / 2 + px(L.detailsText, 'marginTop') * S - px(L.detailsText, 'marginBottom') * S;
                let ry = colTop + logoH;
                rows.forEach((r, i) => {
                    const m = rowMetrics[i], style = m.style, fs = m.fs;
                    const fw = style.fontWeight || detailsFontWeight;
                    const rowX = detX + (style === L.detailsText ? 0 : px(style, 'marginLeft') * S);
                    const rowRight = style === L.detailsText ? detRight : px(style, 'marginRight') * S;
                    const rowValueX = rowX + labW;
                    const rowValueMaxW = Math.max(10, wrapX - 24 - rowRight - rowValueX);
                    ry += m.top;
                    ctx.textAlign = 'left'; ctx.font = `${fw} ${fs * S}px Inter, sans-serif`;
                    ctx.fillStyle = style.labelColor || L.detailsText.labelColor; ctx.fillText(r[0], rowX, ry);
                    ctx.fillStyle = style.color || L.detailsText.color; ctx.fillText(truncateToWidth(ctx, r[1], rowValueMaxW), rowValueX, ry);
                    ry += m.height + m.bottom + rowGap;
                });
            } else {
                const PADB = 24 * S;
                const qrW = Math.max(1, parseFloat(L.qrCode.width) || 180) * S;
                const qrH = Math.max(1, parseFloat(L.qrCode.height) || 180) * S;
                const qrX = W - PADB - qrW - px(L.qrCode, 'marginRight') * S + px(L.qrCode, 'marginLeft') * S;
                const qrSize = qrW;
                const emX = PADB + px(L.emergencyText, 'marginLeft') * S;
                const emMaxW = Math.max(10, qrX - emX - 32 - px(L.emergencyText, 'marginRight') * S);
                const groups = [
                    ['Emergency Name :', student.emerName || 'N/A'],
                    ['Phone :', student.emerPhone || 'N/A']
                ];
                const labH = emergencyLabelFontSize * S * 1.2, valH = emergencyFontSize * S * 1.5, grpGap = 12 * S;
                const blockH = groups.length * (labH + 4 + valH) + (groups.length - 1) * grpGap;
                let gy = (H - blockH) / 2 + px(L.emergencyText, 'marginTop') * S - px(L.emergencyText, 'marginBottom') * S;
                groups.forEach(g => {
                    ctx.textAlign = 'left'; ctx.font = `${emergencyFontWeight} ${emergencyLabelFontSize * S}px Inter, sans-serif`;
                    ctx.letterSpacing = '1px';
                    ctx.fillStyle = L.emergencyText.labelColor;
                    ctx.fillText(g[0].toUpperCase(), emX, gy);
                    ctx.letterSpacing = '0px';
                    gy += labH + 4;
                    ctx.font = `${emergencyFontWeight} ${emergencyFontSize * S}px Inter, sans-serif`;
                    ctx.fillStyle = L.emergencyText.color;
                    ctx.fillText(truncateToWidth(ctx, g[1], emMaxW), emX, gy);
                    gy += valH + grpGap;
                });
                const qrImg = await svgToImg(qrSvgEl, qrW * OUT_S, qrH * OUT_S);
                const qy = (H - qrH) / 2 + px(L.qrCode, 'marginTop') * S - px(L.qrCode, 'marginBottom') * S;
                if (qrImg) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(qrImg, qrX, qy, qrW, qrH); }
                // The QR SVG already contains 3.png with transparent background and a cleared center gap.
                if (!ID_LOGO_IMG) {
                    // Keep the QR fallback label, but never draw a dotted/dashed frame around the QR.
                    ctx.fillStyle = '#6b7280'; ctx.font = `700 ${28}px Inter, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText('QR', qrX + qrSize / 2, qy + qrSize / 2); ctx.textBaseline = 'top';
                }
            }
            ctx.restore();
            return cv;
        }

        function triggerPngDownload(canvas, filename) {
            const clickLink = (href, revoke) => {
                const a = document.createElement('a');
                a.download = filename; a.href = href;
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
                if (revoke) setTimeout(() => URL.revokeObjectURL(href), 5000);
            };
            if (canvas && typeof canvas.toBlob === 'function') {
                canvas.toBlob(blob => {
                    if (blob) clickLink(URL.createObjectURL(blob), true);
                    else clickLink(canvas.toDataURL('image/png'), false);
                }, 'image/png');
                return;
            }
            clickLink(canvas.toDataURL('image/png'), false);
        }

        async function buildQrSvgForLayout(student, layout) {
            const q = layout.qrCode, LP = getLogoPos('qr', layout);
            const logoImg = ID_LOGO_IMG || await loadLocalImg('3.png');
            let logoSource = '3.png';
            if (logoImg) {
                try {
                    const logoCanvas = document.createElement('canvas');
                    logoCanvas.width = logoImg.naturalWidth || logoImg.width;
                    logoCanvas.height = logoImg.naturalHeight || logoImg.height;
                    logoCanvas.getContext('2d').drawImage(logoImg, 0, 0);
                    logoSource = logoCanvas.toDataURL('image/png');
                } catch (e) { /* keep local image path as fallback */ }
            }
            const holder = document.createElement('div');
            holder.style.cssText = 'position:fixed;left:-10000px;top:-10000px;width:1px;height:1px;overflow:hidden;';
            document.body.appendChild(holder);
            try {
                const qr = new QRCodeStyling({
                    width: q.width, height: q.height, type: 'svg', data: idQRData(student), image: logoSource,
                    qrOptions: { errorCorrectionLevel: 'H' },
                    dotsOptions: { color: q.dotsColor, type: q.dotsType },
                    cornersSquareOptions: { color: q.cornersSquareColor, type: q.cornersSquareType },
                    cornersDotOptions: { color: q.cornersDotColor, type: q.cornersDotType },
                    backgroundOptions: { color: q.bgColor },
                    imageOptions: { crossOrigin: 'anonymous', hideBackgroundDots: true, imageSize: Math.min(0.38, Math.max(0.08, LP.size / q.width)), margin: 0 }
                });
                qr.append(holder);
                await new Promise(resolve => setTimeout(resolve, 250));
                const svg = holder.querySelector('svg');
                if (svg) applyQrLogoOffset(svg, LP);
                return svg ? svg.cloneNode(true) : null;
            } finally { holder.remove(); }
        }

        function sanitizeIdFilenamePart(name, fallback) {
            const cleaned = String(name || '')
                .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ')
                .replace(/\s+/g, ' ')
                .trim()
                .replace(/\.+$/, '');
            return cleaned || String(fallback || 'Student_ID');
        }

        function canvasToPngBytes(canvas) {
            return new Promise((resolve, reject) => {
                const fromDataUrl = () => {
                    try {
                        const dataUrl = canvas.toDataURL('image/png');
                        const b64 = dataUrl.split(',')[1] || '';
                        const bin = atob(b64);
                        const out = new Uint8Array(bin.length);
                        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
                        resolve(out);
                    } catch (err) { reject(err); }
                };
                if (canvas && typeof canvas.toBlob === 'function') {
                    canvas.toBlob(blob => {
                        if (!blob) { fromDataUrl(); return; }
                        blob.arrayBuffer().then(buf => resolve(new Uint8Array(buf)), fromDataUrl);
                    }, 'image/png');
                    return;
                }
                fromDataUrl();
            });
        }

        function fhCrc32(bytes) {
            let table = fhCrc32._table;
            if (!table) {
                table = new Uint32Array(256);
                for (let n = 0; n < 256; n++) {
                    let c = n;
                    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
                    table[n] = c >>> 0;
                }
                fhCrc32._table = table;
            }
            let crc = 0xffffffff;
            for (let i = 0; i < bytes.length; i++) crc = table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
            return (crc ^ 0xffffffff) >>> 0;
        }

        function createStoredZipBlob(files) {
            const encoder = new TextEncoder();
            const now = new Date();
            const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((Math.floor(now.getSeconds() / 2)) & 0x1f);
            const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);
            const localParts = [];
            const centralParts = [];
            let offset = 0;
            for (const file of files) {
                const nameBytes = encoder.encode(file.name);
                const data = file.data;
                const crc = fhCrc32(data);
                const localHeader = new Uint8Array(30 + nameBytes.length);
                const lv = new DataView(localHeader.buffer);
                lv.setUint32(0, 0x04034b50, true);
                lv.setUint16(4, 20, true);
                lv.setUint16(6, 0x0800, true); // UTF-8 filename
                lv.setUint16(8, 0, true);      // STORE (PNG already compressed)
                lv.setUint16(10, dosTime, true);
                lv.setUint16(12, dosDate, true);
                lv.setUint32(14, crc, true);
                lv.setUint32(18, data.length, true);
                lv.setUint32(22, data.length, true);
                lv.setUint16(26, nameBytes.length, true);
                lv.setUint16(28, 0, true);
                localHeader.set(nameBytes, 30);
                localParts.push(localHeader, data);

                const centralHeader = new Uint8Array(46 + nameBytes.length);
                const cv = new DataView(centralHeader.buffer);
                cv.setUint32(0, 0x02014b50, true);
                cv.setUint16(4, 20, true);
                cv.setUint16(6, 20, true);
                cv.setUint16(8, 0x0800, true); // UTF-8 filename
                cv.setUint16(10, 0, true);     // STORE
                cv.setUint16(12, dosTime, true);
                cv.setUint16(14, dosDate, true);
                cv.setUint32(16, crc, true);
                cv.setUint32(20, data.length, true);
                cv.setUint32(24, data.length, true);
                cv.setUint16(28, nameBytes.length, true);
                cv.setUint16(30, 0, true);
                cv.setUint16(32, 0, true);
                cv.setUint16(34, 0, true);
                cv.setUint16(36, 0, true);
                cv.setUint32(38, 0, true);
                cv.setUint32(42, offset, true);
                centralHeader.set(nameBytes, 46);
                centralParts.push(centralHeader);

                offset += localHeader.length + data.length;
            }
            const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
            const endRecord = new Uint8Array(22);
            const ev = new DataView(endRecord.buffer);
            ev.setUint32(0, 0x06054b50, true);
            ev.setUint16(4, 0, true);
            ev.setUint16(6, 0, true);
            ev.setUint16(8, files.length, true);
            ev.setUint16(10, files.length, true);
            ev.setUint32(12, centralSize, true);
            ev.setUint32(16, offset, true);
            ev.setUint16(20, 0, true);
            return new Blob([...localParts, ...centralParts, endRecord], { type: 'application/zip' });
        }

        function triggerBlobDownload(blob, filename) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.download = filename;
            a.href = url;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 10000);
        }

        async function downloadIDCards() {
            const student = students.find(s => s.id === currentStudentId);
            if (!student) return;
            // Freeze the latest PNG settings for this download so both sides use the same values.
            const downloadLayout = JSON.parse(JSON.stringify(ID_LAYOUT));
            const fullName = `${student.firstName || ''} ${student.lastName || ''}`.trim();
            const baseName = sanitizeIdFilenamePart(fullName, student.id);
            const btn = document.getElementById('download-id-btn');
            btn.disabled = true;
            try {
                btn.innerText = 'Generating Front...';
                const front = await composeIDFace(student, 'front', null, downloadLayout);
                const frontBytes = await canvasToPngBytes(front);
                btn.innerText = 'Generating Back...';
                // Download QR is generated from the independent download ID_LAYOUT.
                const qrSvg = await buildQrSvgForLayout(student, downloadLayout);
                const back = await composeIDFace(student, 'back', qrSvg, downloadLayout);
                const backBytes = await canvasToPngBytes(back);
                btn.innerText = 'Creating ZIP...';
                const zipBlob = createStoredZipBlob([
                    { name: `${baseName}_Front.png`, data: frontBytes },
                    { name: `${baseName}_Back.png`, data: backBytes }
                ]);
                triggerBlobDownload(zipBlob, `${baseName}.zip`);
            } catch (err) {
                console.error("Download Error:", err);
                showModal('Download Error', 'Could not generate the ID ZIP file. Please try again.');
            } finally {
                btn.innerHTML = `<i class="fa-solid fa-download"></i> Download ID Cards`;
                btn.disabled = false;
            }
        }

        // ---- BEFORE-DOWNLOAD PREVIEW uses the independent ID_LAYOUT_preview settings ----
        // Change ID_LAYOUT_preview to adjust the visible ID and before-download preview.
        // Download PNG styling is independent in ID_LAYOUT.
        const ID_PREVIEW_LAYOUT = ID_LAYOUT_preview;

        // ---- Compact ID Preview before download (both sides shown mini-size) ----
        // Before-download preview uses ID_LAYOUT_preview; downloads use ID_LAYOUT.
        const IDP_K = 0.40;
        const IDP_W = Math.round(368 * IDP_K), IDP_H = Math.round(230 * IDP_K), IDP_GAP = 10;
        const IDP_STACK_H = IDP_H * 2 + IDP_GAP;
        function fitIDPreview() {
            const ov = document.getElementById('id-preview-overlay');
            const wrap = document.getElementById('id-preview-stage');
            const holder = document.getElementById('idp-cards-holder');
            const actions = document.getElementById('idp-actions-row');
            if (!ov || !wrap || !holder || !ov.classList.contains('active')) return;
            const availW = Math.max(ov.clientWidth - 28, 120);
            const actionsH = actions ? actions.offsetHeight : 0;
            const availH = Math.max(ov.clientHeight - actionsH - 44, 160);
            const k = Math.min(1, availW / IDP_W, availH / IDP_STACK_H);
            wrap.style.transform = 'scale(' + k + ')';
            holder.style.height = (IDP_STACK_H * k) + 'px';
        }
        // Student detail page: show one card at a time and fit it to the screen.
        let currentIDSide = 0;
        let idSwipeStartX = null;
        function setIDPageSide(side) {
            currentIDSide = side ? 1 : 0;
            const stack = document.getElementById('id-display-stack');
            if (stack) stack.style.transform = `translateX(${-currentIDSide * ID_PAGE_W}px)`;
        }
        function attachIDSwipe() {
            const viewport = document.getElementById('id-display-viewport');
            if (!viewport || viewport.dataset.swipeReady) return;
            viewport.dataset.swipeReady = '1';
            viewport.addEventListener('touchstart', e => { idSwipeStartX = e.touches && e.touches.length ? e.touches[0].clientX : null; }, { passive: true });
            viewport.addEventListener('touchend', e => {
                if (idSwipeStartX === null || !e.changedTouches || !e.changedTouches.length) return;
                const dx = e.changedTouches[0].clientX - idSwipeStartX;
                if (Math.abs(dx) > 35) setIDPageSide(dx < 0 ? 1 : 0);
                idSwipeStartX = null;
            }, { passive: true });
            viewport.addEventListener('wheel', e => {
                if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 15) {
                    e.preventDefault(); setIDPageSide(e.deltaX > 0 ? 1 : 0);
                }
            }, { passive: false });
        }
        function fitPageIDStack() {
            const view = document.getElementById('view-student-detail');
            const holder = document.getElementById('id-display-holder');
            const viewport = document.getElementById('id-display-viewport');
            const stack = document.getElementById('id-display-stack');
            if (!view || !holder || !viewport || !stack || view.classList.contains('hidden')) return;
            const cw = holder.clientWidth || Math.max(view.clientWidth - 40, 120);
            const k = Math.min(1, Math.max(0.1, (cw - 12) / ID_PAGE_W));
            viewport.style.transform = 'scale(' + k + ')';
            viewport.style.transformOrigin = 'top center';
            viewport.style.width = ID_PAGE_W + 'px';
            viewport.style.height = ID_PAGE_H + 'px';
            holder.style.height = (8 + ID_PAGE_H * k) + 'px';
            setIDPageSide(currentIDSide);
            attachIDSwipe();
        }
        function openIDPreview() {
            const stage = document.getElementById('id-preview-stage');
            if (!stage) { downloadIDCards(); return; }
            const student = students.find(s => s.id === currentStudentId);
            if (!student) return;
            // BEFORE-DOWNLOAD PREVIEW = compact mini-size, using the ID_LAYOUT_preview settings.
            const K = IDP_K, L = scaleIDLayout(ID_PREVIEW_LAYOUT, K);
            stage.innerHTML = '';
            stage.insertAdjacentHTML('beforeend', idCardShell('front', idFrontHTML(student, L, K), IDP_W, IDP_H, K));
            stage.insertAdjacentHTML('beforeend', idCardShell('back', idBackHTML(student, L, K, 'qr-code-container-preview'), IDP_W, IDP_H, K));
            renderQrInto(document.getElementById('qr-code-container-preview'), student, L.qrCode.width, ID_PREVIEW_LAYOUT);
            document.getElementById('id-preview-overlay').classList.add('active');
            requestAnimationFrame(fitIDPreview);
            setTimeout(fitIDPreview, 60);
        }
        function closeIDPreview() {
            const ov = document.getElementById('id-preview-overlay');
            if (ov) ov.classList.remove('active');
            const stage = document.getElementById('id-preview-stage');
            if (stage) stage.innerHTML = '';
        }
        function nextIDPreview() { closeIDPreview(); downloadIDCards(); }
        // Keep BOTH ID displays (page + preview) fitted on every screen size change / zoom level
        function fitAllIDDisplays() { fitIDPreview(); fitPageIDStack(); }
        window.addEventListener('resize', fitAllIDDisplays);
        window.addEventListener('orientationchange', fitAllIDDisplays);
        if (window.visualViewport && window.visualViewport.addEventListener) { try { window.visualViewport.addEventListener('resize', fitAllIDDisplays); } catch (e) {} }
        if (document.fonts && document.fonts.ready && document.fonts.ready.then) { try { document.fonts.ready.then(() => fitPageIDStack()); } catch (e) {} }

        // ============================================================
        //        FRIDAY-STYLE SCAN SESSION, COUNTDOWN & SCORING
        // ============================================================
        const DEFAULT_CLASS_DURATION_SEC = 3600;
        let classScanDurations = (() => { try { return JSON.parse(localStorage.getItem('churchAttClassDurations') || '{}') || {}; } catch(e) { return {}; } })();
        function getClassDuration(classNum) { return Number(classScanDurations[String(classNum)]) === 7200 ? 7200 : 3600; }
        function toggleAttendanceTimePopup(event) {
            if (event) event.stopPropagation();
            if (currentClass == null) { showToastApp('Select a class first'); return; }
            const popup = document.getElementById('att-time-popup');
            const title = document.getElementById('att-time-popup-title');
            if (title) title.textContent = `${attendanceBucketLabel(currentClass)} · ${getClassDuration(currentClass) / 3600} hour`;
            if (popup) popup.classList.toggle('hidden');
        }
        function setAttendanceClassDuration(seconds) {
            if (currentClass == null) return;
            const duration = Number(seconds) === 7200 ? 7200 : 3600;
            classScanDurations[String(currentClass)] = duration;
            try { localStorage.setItem('churchAttClassDurations', JSON.stringify(classScanDurations)); } catch(e) {}
            const active = scanSessions[currentClass];
            if (active) {
                if (active.timer) clearInterval(active.timer);
                active.duration = duration;
                active.startedAt = Date.now();
                active.end = active.startedAt + duration * 1000;
                startCountdownUI(active);
                persistSession();
            }
            const popup = document.getElementById('att-time-popup');
            if (popup) popup.classList.add('hidden');
            showToastApp(`${attendanceBucketLabel(currentClass)} timer set to ${duration / 3600} hour${duration === 7200 ? 's' : ''}`);
        }
        const MARK_COLORS = { '5': '#00ff9d', '3': '#2196F3', '2': '#FFEB3B', '1': '#34d399', '0': '#ff4d4d' };
        let currentClass = null;
        // Per-class scan sessions: every class scans INDEPENDENTLY at the same time.
        // scanSessions = { '1': {classNum, mark, end, scanned, timer}, '3': {...}, ... }
        let scanSessions = {};
        let camLock = false;

        const attScanBtn = document.getElementById('att-scan-btn');
        const attScanLabel = document.getElementById('att-scan-label');
        const attCountdown = document.getElementById('att-countdown');
        const attCountdownNum = document.getElementById('att-countdown-num');
        const camCountdown = document.getElementById('cam-countdown');
        const camCountdownNum = document.getElementById('cam-countdown-num');

        function showToastApp(msg) {
            const t = document.getElementById('app-toast');
            if (!t) return;
            t.textContent = msg; t.classList.add('show');
            clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2000);
        }
        function notify(msg) {
            if (cameraModal.classList.contains('active')) showCamToast(msg); else showToastApp(msg);
        }
        function classStudentsOf(n) {
            const wanted = Number(getCleanClassNumber(n));
            if (!Number.isInteger(wanted) || wanted < 1) return [];
            if (wanted >= 9 && wanted <= 11) {
                return students.filter(s => attendanceGroupClassNumber(s && s.attendanceGroup) === wanted);
            }
            return students.filter(s => Number(getCleanClassNumber(s.className)) === wanted);
        }
        function maxMarkOfClass(n, mode = getActiveAttendanceMode()) {
            const d = getDataForMode(mode); let mx = 0;
            classStudentsOf(n).forEach(s => { const m = d[s.id] || []; for (let i = 0; i < 26; i++) if (String(m[i] ?? '') !== '') mx = Math.max(mx, i + 1); });
            return mx;
        }
        // Resume the first mark that is still incomplete for students who
        // were already registered by that mark. A newly registered student
        // must not make earlier columns look incomplete.
        function nextIncompleteMarkOfClass(n) {
            const list = classStudentsOf(n);
            if (!list.length) return 1;
            const d = getAttendanceData(); // QR scan sessions belong to Attendance
            for (let i = 0; i < 26; i++) {
                const incomplete = list.some(st => {
                    const firstMark = Math.max(1, Math.min(26, parseInt(st.startMark, 10) || 1));
                    if (i + 1 < firstMark) return false;
                    return String(((d[st.id] || [])[i]) ?? '') === '';
                });
                if (incomplete) return i + 1;
            }
            return 27;
        }
        function fmtCountdown(sec) {
            const total = Math.max(0, Math.ceil(sec));
            const hours = Math.floor(total / 3600), minutes = Math.floor((total % 3600) / 60), seconds = total % 60;
            return hours > 0 ? `${hours}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}` : `${minutes}:${String(seconds).padStart(2,'0')}`;
        }

        // ---- Session persistence (survives page reload) — ALL classes at once ----
        function persistSession() {
            const out = {};
            Object.keys(scanSessions).forEach(cn => {
                const s = scanSessions[cn];
                out[cn] = { classNum: s.classNum, mark: s.mark, end: s.end, startedAt: s.startedAt || null, duration: s.duration || getClassDuration(s.classNum), scanned: Object.keys(s.scanned) };
            });
            try {
                if (Object.keys(out).length) localStorage.setItem('churchAttSessions', JSON.stringify(out));
                else localStorage.removeItem('churchAttSessions');
            } catch (e) {}
            try { localStorage.removeItem('churchAttSession'); } catch (e) {} // old single-session key
        }
        function loadSavedSession() { try { return JSON.parse(localStorage.getItem('churchAttSessions') || 'null') || {}; } catch (e) { return {}; } }

        // ---- Countdown UI ----
        function tickCountdown(s) {
            if (!s) return;
            const mine = s.classNum == currentClass; // only the visible class drives the countdown UI
            if (!s.end) {
                if (mine) { if (attCountdown) attCountdown.classList.remove('active', 'warning'); if (camCountdown) camCountdown.classList.remove('active', 'warning'); }
                return;
            }
            const rem = Math.ceil((s.end - Date.now()) / 1000);
            const warn = rem <= 5;
            if (mine) {
                const txt = fmtCountdown(rem);
                if (attCountdownNum) attCountdownNum.textContent = txt;
                if (camCountdownNum) camCountdownNum.textContent = txt;
                if (attCountdown) { attCountdown.classList.toggle('warning', warn); attCountdown.classList.add('active'); }
                if (camCountdown && cameraModal.classList.contains('active')) { camCountdown.classList.add('active'); camCountdown.classList.toggle('warning', warn); }
            }
            if (rem <= 0) endScanSession(false, s.classNum);
        }
        function startCountdownUI(s) { if (s.timer) clearInterval(s.timer); s.timer = setInterval(() => tickCountdown(s), 250); tickCountdown(s); }
        function hideCountdownUI() { [attCountdown, camCountdown].forEach(el => { if (el) el.classList.remove('active', 'warning'); }); }

        // ---- Scan button state (for the class you are viewing) ----
        function updateScanBtnUI() {
            if (!attScanBtn) return;
            const camOpen = cameraModal.classList.contains('active');
            const s = currentClass != null ? scanSessions[currentClass] : null;
            if (s && camOpen) {
                attScanBtn.classList.add('running');
                attScanBtn.innerHTML = '<i class="fa-solid fa-stop"></i>';
                if (attScanLabel) attScanLabel.textContent = 'Stop';
            } else {
                attScanBtn.classList.remove('running');
                attScanBtn.innerHTML = '<i class="fa-solid fa-qrcode"></i>';
                if (attScanLabel) attScanLabel.textContent = 'Scan';
            }
            if (!s) hideCountdownUI();
        }

        // ---- Session lifecycle ----
        function beginSession(classNum) {
            if (!classStudentsOf(classNum).length) { showToastApp('No students in this class'); return false; }
            const mark = nextIncompleteMarkOfClass(classNum);
            if (mark > 26) { showToastApp('All 26 marks are filled for this class'); return false; }
            // Create a pending session. The timer begins after the first successful QR scan.
            const duration = getClassDuration(classNum);
            scanSessions[classNum] = { classNum, mark, duration, startedAt: null, end: null, scanned: {}, timer: null };
            persistSession();
            hideCountdownUI();
            updateScanBtnUI();
            return true;
        }
        function markAbsentForClass(classNum, mark) {
            const d = getAttendanceData(); const touched = [];
            classStudentsOf(classNum).forEach(s => {
                const firstMark = Math.max(1, Math.min(26, parseInt(s.startMark, 10) || 1));
                if (mark < firstMark) return; // before this student's registration
                if (!d[s.id]) d[s.id] = Array(26).fill('');
                if ((d[s.id][mark - 1] || '') === '') { d[s.id][mark - 1] = '0'; touched.push(s.id); }
            });
            saveAttendanceData(d);
            touched.forEach(id => updateMarkCellUI(id, mark, '0', `Absent on Mark ${mark}`));
            refreshVisibleTotals();
            return touched.length > 0;
        }
        function endScanSession(manual, classNum) {
            const cn = classNum !== undefined ? classNum : currentClass;
            const s = scanSessions[cn];
            if (!s) return;
            if (s.timer) clearInterval(s.timer);
            const waiting = !s.end; // no successful scan yet -> just cancel, do not mark absent
            const anyAbsent = waiting ? false : markAbsentForClass(s.classNum, s.mark);
            delete scanSessions[cn]; persistSession();
            if (cameraModal.classList.contains('active') && currentClass == cn) { camLock = false; closeCam(); }
            if (currentClass == cn) hideCountdownUI();
            updateScanBtnUI();
            if (waiting) notify(`Mark ${s.mark} cancelled`);
            else notify(manual ? `Mark ${s.mark} finished \u2014 marks saved${anyAbsent ? ' \u2014 missing marked 0' : ''}` : `Time up! Mark ${s.mark} ended${anyAbsent ? ' \u2014 missing marked 0' : ''}`);
        }
        async function onScanBtnClick() {
            if ('vibrate' in navigator) navigator.vibrate(30);
            // Every class has its OWN session — scanning in one class never blocks another.
            const s = currentClass != null ? scanSessions[currentClass] : null;
            if (s) {
                if (cameraModal.classList.contains('active')) { endScanSession(true, currentClass); }
                else { await openCam(); }
                return;
            }
            if (!beginSession(currentClass)) return;
            const ok = await openCam();
            if (!ok && scanSessions[currentClass]) {
                const s2 = scanSessions[currentClass];
                if (s2.timer) clearInterval(s2.timer);
                delete scanSessions[currentClass]; persistSession(); hideCountdownUI(); updateScanBtnUI();
            }
        }
        function restoreSession() {
            const saved = loadSavedSession();
            Object.keys(saved).forEach(cn => {
                const st = saved[cn];
                const resumeMark = nextIncompleteMarkOfClass(st.classNum);
                if (resumeMark > 26) { return; }
                st.mark = resumeMark;
                const duration = Number(st.duration) === 7200 ? 7200 : getClassDuration(st.classNum);
                // No end time means the session is waiting for its first valid scan.
                if (st.end === null || st.end === undefined) {
                    const s = { classNum: st.classNum, mark: st.mark, duration, startedAt: null, end: null, scanned: {}, timer: null };
                    (st.scanned || []).forEach(id => s.scanned[id] = 1);
                    scanSessions[cn] = s;
                } else if (st.end > Date.now()) {
                    const s = { classNum: st.classNum, mark: st.mark, duration, startedAt: st.startedAt || (st.end - duration * 1000), end: st.end, scanned: {}, timer: null };
                    (st.scanned || []).forEach(id => s.scanned[id] = 1);
                    scanSessions[cn] = s;
                    startCountdownUI(s);
                } else {
                    markAbsentForClass(st.classNum, st.mark);
                }
            });
            if (Object.keys(saved).length) { persistSession(); updateScanBtnUI(); }
        }

        // ---- Live table cell updates ----
        function updateMarkCellUI(studentId, mark, val, title, mode = getActiveAttendanceMode()) {
            const row = document.querySelector(`#attendance-table-body tr[data-sid="${studentId}"]`);
            if (!row) return;
            const cell = row.cells[2 + mark]; if (!cell) return;
            cell.innerHTML = `<span style="color:${MARK_COLORS[val] || '#f3f4f6'};font-size:1.1rem;font-weight:bold">${val}</span>`;
            cell.dataset.value = val; cell.title = title || `Mark ${mark}: Score ${val}`;
            // When this is the student's FIRST registered mark, the days before it display 0
            const mArr = (getDataForMode(mode)[studentId]) || [];
            let firstIdx = -1;
            for (let fi = 0; fi < 26; fi++) { if (String(mArr[fi] ?? '') !== '') { firstIdx = fi; break; } }
            const stForStart = students.find(x => x.id === studentId);
            const beforeRegistrationIdx = Math.max(firstIdx, Math.max(0, (parseInt(stForStart && stForStart.startMark, 10) || 1) - 1));
            if (beforeRegistrationIdx > 0) {
                for (let i = 0; i < beforeRegistrationIdx; i++) {
                    const c = row.cells[3 + i]; if (!c) continue;
                    if ((c.dataset.value || '') === '') {
                        c.innerHTML = `<span style="color:#6b7280;font-size:1.1rem;font-weight:bold">0</span>`;
                        c.dataset.value = ''; c.title = `Mark ${i + 1}: before registration`;
                    }
                }
            }
            updateRowTotalsUI(row);
        }
        function updateRowTotalsUI(row) {
            let t = 0; for (let i = 3; i <= 28; i++) t += parseInt(row.cells[i].dataset.value || '0') || 0;
            const st = students.find(x => x.id === row.dataset.sid);
            const cls = currentClass;
            const mx = Math.max(maxMarkOfClass(cls, getActiveAttendanceMode()), 1);
            row.cells[29].textContent = t; row.cells[29].style.color = '#a5b4fc';
            row.cells[30].textContent = ((t / (mx * 50)) * 100).toFixed(1); row.cells[30].style.color = '#a5b4fc';
        }
        function refreshVisibleTotals() { document.querySelectorAll('#attendance-table-body tr[data-sid]').forEach(r => updateRowTotalsUI(r)); }

        // ---- Permission: double-click toggles a cell 0 -> 2 -> 0 ----
        function bindGlobalHandlers() {
            const tbody = document.getElementById('attendance-table-body');
            // Permission double-click is handled by the delegated table handler for both modes.

            // Double-tap / double-click the time count -> finish time & save marks (missing students marked 0)
            const cd = document.getElementById('att-countdown');
            if (cd) {
                let cdTaps = 0, cdTapTimer = null;
                cd.addEventListener('click', () => {
                    const s = currentClass != null ? scanSessions[currentClass] : null;
                    if (!s) return;
                    cdTaps++;
                    clearTimeout(cdTapTimer);
                    cdTapTimer = setTimeout(() => { cdTaps = 0; }, 450);
                    if (cdTaps >= 2) { cdTaps = 0; clearTimeout(cdTapTimer); endScanSession(true, currentClass); }
                });
            }
        }

        // ============================================================
        //              ARCHIVE / HISTORY / DOWNLOAD (DOCX)
        // ============================================================
        const archiveModal = document.getElementById('archive-title-modal');
        const archiveTitleInput = document.getElementById('archive-title-input');
        const exportModal = document.getElementById('export-title-modal');
        const historyModalEl = document.getElementById('history-modal');
        const historyViewModalEl = document.getElementById('history-view-modal');
        const confirmModalEl = document.getElementById('confirm-modal');
        let exportContext = null;
        let confirmAction = null;

        function showConfirm(title, msg, onYes) { setTimeout(fhSyncBackHistory, 0);
            document.getElementById('confirm-title').textContent = title;
            document.getElementById('confirm-msg').textContent = msg;
            confirmAction = onYes;
            confirmModalEl.classList.add('active');
        }
        document.getElementById('confirm-yes').onclick = () => { confirmModalEl.classList.remove('active'); const f = confirmAction; confirmAction = null; if (f) f(); };
        document.getElementById('confirm-no').onclick = () => { confirmModalEl.classList.remove('active'); confirmAction = null; };

        function getHistory() { try { return JSON.parse(localStorage.getItem('churchAttHistory') || '[]'); } catch (e) { return []; } }
        function saveHistory(h) { localStorage.setItem('churchAttHistory', JSON.stringify(h)); if (typeof idbSet === 'function') idbSet('churchAttHistory', h); }
        function classHasMarks(classNum) {
            const d = getDataForMode(getActiveAttendanceMode()); let any = false;
            classStudentsOf(classNum).forEach(s => { const m = d[s.id] || []; for (let i = 0; i < 26; i++) if (m[i] && m[i] !== '') any = true; });
            return any;
        }

        // ============================================================
        //        FIREBASE CLOUD SYNC (added like work friday)
        //        History entries are pushed to the Realtime Database,
        //        live-rendered via onValue, and queued offline.
        // ============================================================
        const firebaseConfig = {
            apiKey: "AIzaSyCMRTFoqIbgPGROK37ZPgiV_aYr7vqmIxU",
            authDomain: "fre-haymanot.firebaseapp.com",
            databaseURL: "https://fre-haymanot-default-rtdb.firebaseio.com",
            projectId: "fre-haymanot",
            storageBucket: "fre-haymanot.firebasestorage.app",
            messagingSenderId: "955601767630",
            appId: "1:955601767630:web:005b7f0d8a9f0dde7a549f",
            measurementId: "G-BBB77HK26W"
        };

        const FH_ALLOWED_UID = "7HKFe2E6JGgIaBcoJlqP76fG2Rx2";
        const FH_LOGIN_EMAIL = "FreHaymanot@gmail.com";
        let fb = null, fbReady = false, unsubscribeHistory = null, unsubscribeStudents = null, unsubscribeAtt = null, unsubscribeMarks = null, applyingRemote = false;

        // ============================================================
        //   UNIVERSAL BACK NAVIGATION, SETTINGS, LOCAL CLEAR CACHE,
        //   SELECTIVE LAZY DOWNLOAD & OFFLINE PASSWORD AUTH
        // ============================================================
        const FH_APP_CFG = {
            appKey: "fre",
            appName: "Fre Haymanot",
            allowedUid: "7HKFe2E6JGgIaBcoJlqP76fG2Rx2",
            loginEmail: "FreHaymanot@gmail.com",
            fbRoot: "",
            lsPrefix: "",
            homeView: "home-root",
            isFre: true
        };

        const FH_OFFLINE_AUTH_KEY = 'fh_offline_auth_v1_' + FH_APP_CFG.appKey;
        const FH_SESSION_ACTIVE_KEY = 'fh_session_active_v1_' + FH_APP_CFG.appKey;
        const FH_LAZY_KEY = 'fh_lazy_sync_mode_' + FH_APP_CFG.appKey;
        let fhSessionPassword = null;
        let fhSessionActiveMemory = null;
        let fhLoggedOutExplicitly = false;
        let fhLazyModeMemory = false;
        let fhLoadedClasses = new Set();
        let fhLoadedDetails = new Set();
        let fhLoadedAttClasses = new Set();
        let fhLoadedMarkClasses = new Set();
        let fhLoadedHistoryClasses = new Set();
        let fhLastNonSettingsView = FH_APP_CFG.homeView;
        let fhLastNonSettingsPickerOpen = false;
        let fhAttendanceFromPicker = false;
        let _fhGuardPushed = false;
        let _fhGuardCount = 0;
        let _fhViewStack = [];
        let _fhRestoringHistory = false;

        function isLazyMode() {
            if (fhLazyModeMemory) return true;
            try { return localStorage.getItem(FH_LAZY_KEY) === '1' || localStorage.getItem('fh_lazy_sync_mode') === '1'; } catch (e) { return false; }
        }

        // Pure-JS SHA-256 fallback for HTTP/file:// WebViews without crypto.subtle
        function fhPureSha256(ascii) {
            function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
            const mathPow = Math.pow, maxWord = mathPow(2, 32), lengthProperty = 'length';
            let i, j, result = '';
            const words = [], asciiBitLength = ascii[lengthProperty] * 8;
            let hash = fhPureSha256.h = fhPureSha256.h || [];
            let k = fhPureSha256.k = fhPureSha256.k || [];
            let primeCounter = k[lengthProperty], isComposite = {};
            for (let candidate = 2; primeCounter < 64; candidate++) {
                if (!isComposite[candidate]) {
                    for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
                    hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
                    k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
                }
            }
            ascii += '\x80';
            while ((ascii[lengthProperty] % 64) - 56) ascii += '\x00';
            for (i = 0; i < ascii[lengthProperty]; i++) {
                j = ascii.charCodeAt(i);
                if (j >> 8) return '';
                words[i >> 2] |= j << ((3 - i) % 4) * 8;
            }
            words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
            words[words[lengthProperty]] = (asciiBitLength);
            for (j = 0; j < words[lengthProperty];) {
                const w = words.slice(j, j += 16), oldHash = hash;
                hash = hash.slice(0, 8);
                for (i = 0; i < 64; i++) {
                    const w15 = w[i - 15], w2 = w[i - 2];
                    const a = hash[0], e = hash[4];
                    const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] +
                        (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
                    const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
                    hash = [(temp1 + temp2) | 0].concat(hash);
                    hash[4] = (hash[4] + temp1) | 0;
                }
                for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
            }
            for (i = 0; i < 8; i++) {
                for (j = 3; j + 1; j--) {
                    const b = (hash[i] >> (j * 8)) & 255;
                    result += ((b < 16) ? 0 : '') + b.toString(16);
                }
            }
            return result;
        }

        async function fhSha256Hex(text) {
            try {
                if (window.crypto && window.crypto.subtle) {
                    const bytes = new TextEncoder().encode(String(text));
                    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
                    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
                }
            } catch (e) {}
            const utf8 = unescape(encodeURIComponent(String(text)));
            return fhPureSha256(utf8);
        }

        function fhRandomSalt() {
            try {
                if (window.crypto && window.crypto.getRandomValues) {
                    const arr = new Uint8Array(16);
                    window.crypto.getRandomValues(arr);
                    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
                }
            } catch (e) {}
            return Math.random().toString(36).slice(2) + Date.now().toString(36);
        }

        async function fhSaveOfflinePasswordHash(password) {
            try {
                const salt = fhRandomSalt();
                const hash = await fhSha256Hex(salt + ':' + FH_APP_CFG.allowedUid + ':' + String(password));
                const rec = { uid: FH_APP_CFG.allowedUid, salt, hash, savedAt: Date.now() };
                try { window.localStorage.setItem(FH_OFFLINE_AUTH_KEY, JSON.stringify(rec)); } catch (e) {}
                try { if (typeof idbSet === 'function') await idbSet('__fh_offline_auth__', rec); } catch (e) {}
            } catch (e) { console.warn('Could not save offline password hash:', e); }
        }

        async function fhGetOfflineAuthRecord() {
            try {
                const raw = window.localStorage.getItem(FH_OFFLINE_AUTH_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && parsed.uid === FH_APP_CFG.allowedUid && parsed.hash && parsed.salt) return parsed;
                }
            } catch (e) {}
            try {
                if (typeof idbGet === 'function') {
                    const rec = await idbGet('__fh_offline_auth__');
                    if (rec && rec.uid === FH_APP_CFG.allowedUid && rec.hash && rec.salt) {
                        try { window.localStorage.setItem(FH_OFFLINE_AUTH_KEY, JSON.stringify(rec)); } catch (e) {}
                        return rec;
                    }
                }
            } catch (e) {}
            return null;
        }

        async function fhVerifyOfflinePassword(password) {
            const rec = await fhGetOfflineAuthRecord();
            if (!rec) return { ok: false, reason: 'no_record' };
            const hash = await fhSha256Hex(rec.salt + ':' + FH_APP_CFG.allowedUid + ':' + String(password));
            return { ok: hash === rec.hash, reason: hash === rec.hash ? 'matched' : 'wrong_password' };
        }

        function fhSetSessionActive(active) {
            fhSessionActiveMemory = Boolean(active);
            fhLoggedOutExplicitly = !active;
            try { window.localStorage.setItem(FH_SESSION_ACTIVE_KEY, active ? '1' : '0'); } catch (e) {}
            try { if (typeof idbSet === 'function') idbSet('__fh_session_active__', active ? '1' : '0'); } catch (e) {}
        }
        function fhIsSessionActive() {
            if (fhLoggedOutExplicitly || fhSessionActiveMemory === false) return false;
            if (fhSessionActiveMemory === true) return true;
            try { return window.localStorage.getItem(FH_SESSION_ACTIVE_KEY) === '1'; } catch (e) { return false; }
        }

        // ---- Auth Overlay & Dual Online/Offline Sign-In ----
        let _fhPwVisible = false;
        const _fhSupportsTextSecurity = (() => {
            try { return typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('-webkit-text-security', 'disc'); } catch (e) { return true; }
        })();
        function applyAuthPasswordMask(visible) {
            _fhPwVisible = Boolean(visible);
            const input = document.getElementById('fh-auth-password');
            const eyeBtn = document.getElementById('fh-auth-eye');
            if (input) {
                if (_fhSupportsTextSecurity) {
                    input.type = 'text';
                    input.classList.toggle('fh-pw-masked', !_fhPwVisible);
                } else {
                    input.classList.remove('fh-pw-masked');
                    input.type = _fhPwVisible ? 'text' : 'password';
                }
            }
            if (eyeBtn) {
                eyeBtn.innerHTML = _fhPwVisible ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
                eyeBtn.setAttribute('aria-label', _fhPwVisible ? 'Hide password' : 'Show password');
                eyeBtn.title = _fhPwVisible ? 'Hide password' : 'Show password';
            }
        }
        function toggleAuthPasswordVisibility() {
            applyAuthPasswordMask(!_fhPwVisible);
            const input = document.getElementById('fh-auth-password');
            if (input) input.focus({ preventScroll: true });
        }
        window.toggleAuthPasswordVisibility = toggleAuthPasswordVisibility;

        function showFirebaseLogin(message = '') {
            const overlay = document.getElementById('fh-auth-overlay');
            const error = document.getElementById('fh-auth-error');
            const submitBtn = document.getElementById('fh-auth-submit');
            if (overlay) { overlay.classList.add('active'); overlay.classList.remove('auth-loading'); }
            if (submitBtn) submitBtn.textContent = 'Log In';
            if (error) error.textContent = message;
            applyAuthPasswordMask(false);
            fhSyncBackHistory();
        }
        function hideFirebaseLogin() {
            const overlay = document.getElementById('fh-auth-overlay');
            const password = document.getElementById('fh-auth-password');
            const error = document.getElementById('fh-auth-error');
            if (overlay) overlay.classList.remove('active');
            if (password) password.value = '';
            if (error) error.textContent = '';
            applyAuthPasswordMask(false);
            fhSyncBackHistory();
        }

        let fbInitialized = false, fbLoadPromise = null, authStateUnsubscribe = null, authWaitPromise = null, authWaitResolve = null, fhSigningInManually = false;

        function fhWithTimeout(promise, ms, errCode = 'auth/network-request-failed') {
            return new Promise((resolve, reject) => {
                const timer = setTimeout(() => {
                    const err = new Error('Request timed out. Please try again.');
                    err.code = errCode;
                    reject(err);
                }, ms);
                Promise.resolve(promise).then(
                    (val) => { clearTimeout(timer); resolve(val); },
                    (err) => { clearTimeout(timer); reject(err); }
                );
            });
        }

        async function loadFirebase() {
            if (fbInitialized && fb) return true;
            if (fbLoadPromise) return fbLoadPromise;
            fbLoadPromise = (async () => {
                try {
                    const [fa, fdb, fAuth] = await fhWithTimeout(Promise.all([
                        import("https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js"),
                        import("https://www.gstatic.com/firebasejs/13.2.0/firebase-database.js"),
                        import("https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js")
                    ]), 30000, 'firebase/load-timeout');
                    let app;
                    const namedApp = FH_APP_CFG.appName.replace(/\s+/g, '');
                    try {
                        app = FH_APP_CFG.isFre
                            ? fa.initializeApp(firebaseConfig)
                            : fa.initializeApp(firebaseConfig, namedApp);
                    } catch (dupErr) {
                        app = (fa.getApps().find(a => a && a.name === (FH_APP_CFG.isFre ? '[DEFAULT]' : namedApp)))
                            || fa.getApps()[0]
                            || fa.initializeApp(firebaseConfig);
                    }
                    const db = fdb.getDatabase(app);
                    const auth = fAuth.getAuth(app);
                    const root = FH_APP_CFG.fbRoot;
                    fb = {
                        ref: fdb.ref, push: fdb.push, onValue: fdb.onValue, remove: fdb.remove, get: fdb.get, set: fdb.set, update: fdb.update,
                        query: fdb.query, orderByChild: fdb.orderByChild, equalTo: fdb.equalTo, db,
                        auth, signInWithEmailAndPassword: fAuth.signInWithEmailAndPassword,
                        signOut: fAuth.signOut, onAuthStateChanged: fAuth.onAuthStateChanged,
                        historyRef: fdb.ref(db, root + 'history'),
                        studentsRef: fdb.ref(db, root + 'students'),
                        attRef: fdb.ref(db, root + 'attendance'),
                        markRef: fdb.ref(db, root + 'marks')
                    };
                    fbInitialized = true;
                    // Load optional Analytics in the background so it never delays login.
                    import("https://www.gstatic.com/firebasejs/13.2.0/firebase-analytics.js")
                        .then(fan => { try { fan.getAnalytics(app); } catch (e) {} })
                        .catch(() => {});
                    return true;
                } catch (err) {
                    console.warn("Firebase load failed (may be offline):", err);
                    fbReady = false;
                    return false;
                } finally {
                    fbLoadPromise = null;
                }
            })();
            return fbLoadPromise;
        }

        function fbRef(path) {
            if (!fbInitialized || !fb) return null;
            const clean = String(path || '').replace(/^\/+/, '');
            const root = FH_APP_CFG.fbRoot;
            const full = (!root || clean.startsWith(root)) ? clean : (root + clean);
            return fb.ref(fb.db, full);
        }

        async function fhVerifyPasswordViaRest(password) {
            const url = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + encodeURIComponent(firebaseConfig.apiKey);
            const controller = (typeof AbortController === 'function') ? new AbortController() : null;
            const timer = controller ? setTimeout(() => controller.abort(), 12000) : null;
            try {
                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: FH_APP_CFG.loginEmail,
                        password: String(password),
                        returnSecureToken: true
                    }),
                    signal: controller ? controller.signal : undefined
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && data && data.localId) {
                    return { ok: true, uid: data.localId };
                }
                const errMsg = String(data?.error?.message || '').toUpperCase();
                if (
                    errMsg.includes('INVALID_LOGIN_CREDENTIALS') ||
                    errMsg.includes('INVALID_PASSWORD') ||
                    errMsg.includes('EMAIL_NOT_FOUND')
                ) {
                    return { ok: false, code: 'auth/invalid-credential', message: 'Incorrect password.' };
                }
                if (errMsg.includes('TOO_MANY_ATTEMPTS')) {
                    return { ok: false, code: 'auth/too-many-requests', message: 'Too many attempts. Please wait and try again.' };
                }
                return { ok: false, code: errMsg || ('http-' + res.status), message: errMsg || 'Sign in failed.' };
            } catch (e) {
                return { ok: false, code: 'auth/network-request-failed', message: e?.message || 'Network error' };
            } finally {
                if (timer) clearTimeout(timer);
            }
        }

        function fhCompleteBackgroundSdkAuth(password) {
            (async () => {
                try {
                    if (!fbInitialized) await loadFirebase();
                    if (!fbInitialized || !fb || fhLoggedOutExplicitly) return;
                    const u = fb.auth && fb.auth.currentUser;
                    if (u && u.uid === FH_APP_CFG.allowedUid) {
                        fbReady = true;
                        if (FH_APP_CFG.isFre && typeof authenticateRosterMirrors === 'function' && navigator.onLine) {
                            authenticateRosterMirrors(password).catch(() => {});
                        }
                        if (typeof syncAfterOnlineAuth === 'function') syncAfterOnlineAuth().catch(() => {});
                        return;
                    }
                    fhSigningInManually = true;
                    const cred = await fb.signInWithEmailAndPassword(fb.auth, FH_APP_CFG.loginEmail, password);
                    if (cred && cred.user && cred.user.uid === FH_APP_CFG.allowedUid && !fhLoggedOutExplicitly) {
                        fbReady = true;
                        if (FH_APP_CFG.isFre && typeof authenticateRosterMirrors === 'function' && navigator.onLine) {
                            authenticateRosterMirrors(password).catch(() => {});
                        }
                        if (typeof syncAfterOnlineAuth === 'function') syncAfterOnlineAuth().catch(() => {});
                    }
                } catch (e) {
                } finally {
                    fhSigningInManually = false;
                }
            })();
        }

        function bindAuthForm() {
            const form = document.getElementById('fh-auth-card');
            if (!form || form.dataset.bound) return;
            form.dataset.bound = '1';
            form.addEventListener('submit', async (event) => {
                event.preventDefault();
                const password = document.getElementById('fh-auth-password')?.value || '';
                const overlay = document.getElementById('fh-auth-overlay');
                const error = document.getElementById('fh-auth-error');
                const submitBtn = document.getElementById('fh-auth-submit');
                if (!password) { showFirebaseLogin('Enter your password.'); return; }
                overlay?.classList.add('auth-loading');
                if (submitBtn) submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin text-base" aria-label="Loading"></i>';
                if (error) error.textContent = '';

                const finishLoginSuccess = (onlineAuthenticated) => {
                    fhLoggedOutExplicitly = false;
                    fhSessionPassword = password;
                    fhSetSessionActive(true);
                    if (onlineAuthenticated) fbReady = true;
                    hideFirebaseLogin();
                    // Save offline password hash in the background so IndexedDB never stalls login.
                    fhSaveOfflinePasswordHash(password).catch(() => {});
                    if (FH_APP_CFG.isFre && typeof authenticateRosterMirrors === 'function' && navigator.onLine) {
                        authenticateRosterMirrors(password).catch(() => {});
                    }
                    if (authWaitResolve) { const r = authWaitResolve; authWaitResolve = null; r(true); }
                    if (onlineAuthenticated && typeof syncAfterOnlineAuth === 'function') {
                        syncAfterOnlineAuth().catch(() => {});
                    }
                };

                try {
                    let lastNetworkErrCode = '';
                    if (navigator.onLine) {
                        // Fast path: if Firebase SDK is already loaded, sign in directly.
                        if (fbInitialized && fb) {
                            fhSigningInManually = true;
                            try {
                                const credential = await fhWithTimeout(
                                    fb.signInWithEmailAndPassword(fb.auth, FH_APP_CFG.loginEmail, password),
                                    10000,
                                    'auth/network-request-failed'
                                );
                                if (credential.user.uid !== FH_APP_CFG.allowedUid) {
                                    await fb.signOut(fb.auth);
                                    showFirebaseLogin('This account UID is not authorized.');
                                    return;
                                }
                                finishLoginSuccess(true);
                                return;
                            } catch (err) {
                                const code = err?.code || '';
                                if (code !== 'auth/network-request-failed') {
                                    const msg = (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found')
                                        ? 'Incorrect password.'
                                        : (err?.message || 'Sign in failed.');
                                    showFirebaseLogin(msg);
                                    return;
                                }
                                lastNetworkErrCode = code;
                            } finally {
                                fhSigningInManually = false;
                            }
                        }

                        // Fast REST verification fallback (bypasses slow ESM CDN downloads and IndexedDB auth locks).
                        const restRes = await fhVerifyPasswordViaRest(password);
                        if (restRes.ok) {
                            if (restRes.uid !== FH_APP_CFG.allowedUid) {
                                showFirebaseLogin('This account UID is not authorized.');
                                return;
                            }
                            finishLoginSuccess(false);
                            fhCompleteBackgroundSdkAuth(password);
                            return;
                        }
                        if (restRes.code !== 'auth/network-request-failed') {
                            showFirebaseLogin(restRes.message || 'Sign in failed.');
                            return;
                        }
                        lastNetworkErrCode = restRes.code;
                    }

                    // Offline login verification using hash saved after first online login
                    const res = await fhVerifyOfflinePassword(password);
                    if (res.ok) {
                        finishLoginSuccess(false);
                        if (navigator.onLine) fhCompleteBackgroundSdkAuth(password);
                    } else if (res.reason === 'no_record') {
                        showFirebaseLogin(navigator.onLine
                            ? ('Unable to reach sign-in server' + (lastNetworkErrCode ? ' (' + lastNetworkErrCode + ')' : '') + '. Please try again.')
                            : 'Internet connection is required the first time you sign in.');
                    } else {
                        showFirebaseLogin('Incorrect password.');
                    }
                } finally {
                    fhSigningInManually = false;
                    overlay?.classList.remove('auth-loading');
                    if (submitBtn) submitBtn.textContent = 'Log In';
                }
            });
        }

        async function waitForFirebaseLogin() {
            if (authWaitPromise) return authWaitPromise;
            bindAuthForm();
            authWaitPromise = new Promise(async (resolve) => {
                authWaitResolve = resolve;
                const offlineRec = await fhGetOfflineAuthRecord();
                let idbSessionVal = null;
                try { if (typeof idbGet === 'function') idbSessionVal = await idbGet('__fh_session_active__'); } catch (e) {}
                if (idbSessionVal === '0') {
                    fhSessionActiveMemory = false;
                    fhLoggedOutExplicitly = true;
                }
                const sessionWasActive = !fhLoggedOutExplicitly && (fhIsSessionActive() || idbSessionVal === '1');

                // Offline or unable to reach Firebase: unlock immediately if already opened online before and not logged out;
                // otherwise show the password-only login box for offline login.
                if (!navigator.onLine || !fbInitialized) {
                    if (offlineRec && sessionWasActive) {
                        fhLoggedOutExplicitly = false;
                        fhSessionActiveMemory = true;
                        hideFirebaseLogin();
                        if (authWaitResolve) { const r = authWaitResolve; authWaitResolve = null; r(true); }
                        return;
                    }
                    showFirebaseLogin(offlineRec ? 'Offline — enter your password to sign in.' : 'Connect to the internet for first sign-in.');
                    return;
                }

                // Online with Firebase initialized
                authStateUnsubscribe = fb.onAuthStateChanged(fb.auth, async (user) => {
                    if (fhLoggedOutExplicitly) {
                        fbReady = false;
                        if (user) { try { await fb.signOut(fb.auth); } catch (e) {} }
                        showFirebaseLogin('');
                        return;
                    }
                    if (user && user.uid === FH_APP_CFG.allowedUid) {
                        if (!fhSigningInManually && !fhIsSessionActive() && (window.localStorage.getItem(FH_SESSION_ACTIVE_KEY) === '0' || idbSessionVal === '0')) {
                            try { await fb.signOut(fb.auth); } catch (e) {}
                            fbReady = false;
                            showFirebaseLogin('');
                            return;
                        }
                        fbReady = true;
                        fhSetSessionActive(true);
                        hideFirebaseLogin();
                        if (authWaitResolve) { const r = authWaitResolve; authWaitResolve = null; r(true); }
                    } else {
                        fbReady = false;
                        if (user) { try { await fb.signOut(fb.auth); } catch (e) {} }
                        showFirebaseLogin(user ? 'This account is not authorized.' : '');
                    }
                }, (err) => {
                    if (offlineRec && sessionWasActive && !fhLoggedOutExplicitly) {
                        hideFirebaseLogin();
                        if (authWaitResolve) { const r = authWaitResolve; authWaitResolve = null; r(true); }
                    } else {
                        showFirebaseLogin('Authentication error: ' + (err?.message || 'Please try again.'));
                    }
                });
            });
            return authWaitPromise;
        }

        function unsubscribeAllCloudListeners() {
            [unsubscribeHistory, unsubscribeStudents, unsubscribeAtt, unsubscribeMarks].forEach(unsub => {
                if (typeof unsub === 'function') { try { unsub(); } catch (e) {} }
            });
            unsubscribeHistory = null;
            unsubscribeStudents = null;
            unsubscribeAtt = null;
            unsubscribeMarks = null;
        }

        async function logoutApp() {
            try {
                fhLoggedOutExplicitly = true;
                fhSessionPassword = null;
                fhSetSessionActive(false);
                fbReady = false;
                if (typeof fhRosterMirrorTimer !== 'undefined' && fhRosterMirrorTimer) {
                    clearTimeout(fhRosterMirrorTimer);
                    fhRosterMirrorTimer = null;
                }
                unsubscribeAllCloudListeners();
                try { if (typeof closeCam === 'function') closeCam(); } catch (e) {}
                const confirmBox = document.getElementById('settings-clear-confirm-box');
                const clearBtn = document.getElementById('settings-clear-cache-btn');
                if (confirmBox) confirmBox.classList.add('hidden');
                if (clearBtn) clearBtn.classList.remove('hidden');
                try { closeSettingsPage(true); } catch (e) {}
                authWaitPromise = null;
                authWaitResolve = null;
                const overlay = document.getElementById('fh-auth-overlay');
                const passwordEl = document.getElementById('fh-auth-password');
                if (overlay) {
                    overlay.classList.remove('auth-loading', 'hidden');
                    overlay.classList.add('active');
                }
                if (passwordEl) passwordEl.value = '';
                showFirebaseLogin('');
                showToastApp('Logged out');
                if (fbInitialized && fb && fb.auth) {
                    try { await fb.signOut(fb.auth); } catch (e) {}
                }
                if (typeof fhRosterMirrorDbs !== 'undefined' && fhRosterMirrorDbs && fb && fb.signOut) {
                    for (const api of fhRosterMirrorDbs.values()) {
                        if (api && api.auth) {
                            try { await fb.signOut(api.auth); } catch (e) {}
                        }
                    }
                }
            } catch (err) {
                console.warn('Logout warning:', err);
                showFirebaseLogin('');
            }
        }
        window.logoutApp = logoutApp;

        // ---- Settings Page + Clear Cache (Local-Only) ----
        let _fhPendingDataUsageAction = null;
        function _fhResetDataUsageUI() {
            const panel = document.getElementById('settings-clear-confirm-box');
            const confirmBar = document.getElementById('settings-data-usage-confirm');
            const chev = document.getElementById('settings-data-usage-chevron');
            const clearBtn = document.getElementById('settings-clear-cache-btn');
            _fhPendingDataUsageAction = null;
            if (panel) panel.classList.add('hidden');
            if (confirmBar) confirmBar.classList.add('hidden');
            if (chev) chev.style.transform = '';
            if (clearBtn) clearBtn.classList.remove('hidden');
        }
        function openSettingsPage() {
            const active = [...document.querySelectorAll('.app-view')].find(v => !v.classList.contains('hidden'));
            if (active && active.id !== 'view-settings') {
                fhLastNonSettingsView = active.id.replace(/^view-/, '');
                const picker = document.getElementById('attendance-class-picker');
                fhLastNonSettingsPickerOpen = (active.id === 'view-attendance-root' && picker && !picker.classList.contains('hidden'));
            }
            _fhResetDataUsageUI();
            if (typeof window.__fhUpdateInstallUI === 'function') window.__fhUpdateInstallUI();
            showView('settings');
            if (typeof switchNavTabVisualOnly === 'function') switchNavTabVisualOnly('settings');
        }

        function closeSettingsPage(forceHome = true) {
            _fhResetDataUsageUI();
            const target = 'home-root';
            showView(target);
            if (typeof switchNavTabVisualOnly === 'function') {
                switchNavTabVisualOnly('');
            }
        }

        function toggleDataUsagePanel() {
            const panel = document.getElementById('settings-clear-confirm-box');
            const chev = document.getElementById('settings-data-usage-chevron');
            if (!panel) return;
            const willOpen = panel.classList.contains('hidden');
            panel.classList.toggle('hidden', !willOpen);
            if (!willOpen) cancelDataUsageConfirm();
            if (chev) chev.style.transform = willOpen ? 'rotate(90deg)' : '';
            if (typeof fhSyncBackHistory === 'function') fhSyncBackHistory();
        }
        window.toggleDataUsagePanel = toggleDataUsagePanel;

        function promptDataUsageAction(action) {
            _fhPendingDataUsageAction = action;
            const confirmBar = document.getElementById('settings-data-usage-confirm');
            const confirmText = document.getElementById('settings-data-usage-confirm-text');
            const confirmBtn = document.getElementById('settings-clear-confirm-btn');
            const msgs = {
                file: 'Clear all cached files and local app data? Your saved password will stay.',
                password: 'Clear your saved password and sign out? Cached files will stay.',
                all: 'Clear all cached files, local data, and saved password?'
            };
            const btnLabels = { file: 'Clear File', password: 'Clear Password', all: 'Clear All' };
            if (confirmText) confirmText.textContent = msgs[action] || msgs.file;
            if (confirmBtn) { confirmBtn.disabled = false; confirmBtn.textContent = btnLabels[action] || 'Clear'; }
            if (confirmBar) {
                confirmBar.classList.remove('hidden');
                try { confirmBar.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
            }
            if (typeof fhSyncBackHistory === 'function') fhSyncBackHistory();
        }
        window.promptDataUsageAction = promptDataUsageAction;

        function cancelDataUsageConfirm() {
            _fhPendingDataUsageAction = null;
            const confirmBar = document.getElementById('settings-data-usage-confirm');
            if (confirmBar) confirmBar.classList.add('hidden');
        }
        window.cancelDataUsageConfirm = cancelDataUsageConfirm;

        function promptClearCache() { toggleDataUsagePanel(); }
        function cancelClearCachePrompt() { _fhResetDataUsageUI(); }

        async function executeDataUsageAction() {
            const action = _fhPendingDataUsageAction || 'file';
            if (action === 'password') {
                await clearSavedPasswordData();
            } else if (action === 'all') {
                await clearAllAppData();
            } else {
                await confirmClearCache();
            }
        }
        window.executeDataUsageAction = executeDataUsageAction;

        function fhSoftTimeout(promise, ms = 1500) {
            return new Promise((resolve) => {
                let done = false;
                const finish = (v) => { if (!done) { done = true; clearTimeout(timer); resolve(v); } };
                const timer = setTimeout(() => finish(undefined), ms);
                Promise.resolve(promise).then(finish, () => finish(undefined));
            });
        }

        function fhClearFreAuthKeys() {
            const appTag = FH_APP_CFG.appName.replace(/\s+/g, '');
            const apiKey = (typeof firebaseConfig !== 'undefined' && firebaseConfig.apiKey) ? String(firebaseConfig.apiKey) : '';
            try { window.localStorage.removeItem(FH_OFFLINE_AUTH_KEY); } catch (e) {}
            try { window.localStorage.removeItem(FH_SESSION_ACTIVE_KEY); } catch (e) {}
            try {
                const allKeys = [];
                for (let i = 0; i < window.localStorage.length; i++) {
                    const k = window.localStorage.key(i);
                    if (k) allKeys.push(k);
                }
                allKeys.forEach(k => {
                    if (
                        (k.startsWith('firebase:authUser') || k.startsWith('firebase:redirectUser') || k.startsWith('firebase:persistence')) &&
                        ((apiKey && k.includes(apiKey)) || k.includes('[DEFAULT]') || (appTag && k.includes(appTag)))
                    ) {
                        try { window.localStorage.removeItem(k); } catch (e) {}
                    }
                });
            } catch (e) {}
        }

        async function clearSavedPasswordData() {
            const btn = document.getElementById('settings-clear-confirm-btn');
            if (btn) { btn.disabled = true; btn.textContent = 'Clearing...'; }
            try {
                fhLoggedOutExplicitly = true;
                fhSessionActiveMemory = false;
                fhSessionPassword = null;
                fbReady = false;
                authWaitPromise = null;
                authWaitResolve = null;
                fhClearFreAuthKeys();
                try { unsubscribeAllCloudListeners(); } catch (e) {}
                try { if (typeof closeCam === 'function') closeCam(); } catch (e) {}
                await fhSoftTimeout((async () => {
                    const db = await idbOpen();
                    await new Promise((res) => {
                        const tx = db.transaction(IDB_STORE, 'readwrite');
                        const store = tx.objectStore(IDB_STORE);
                        store.delete('__fh_offline_auth__');
                        store.delete('__fh_session_active__');
                        tx.oncomplete = res;
                        tx.onerror = res;
                        tx.onabort = res;
                    });
                })(), 1500);
                // Re-ensure localStorage keys stay cleared after any pending async write.
                fhClearFreAuthKeys();
                try { window.localStorage.setItem(FH_SESSION_ACTIVE_KEY, '0'); } catch (e) {}
                _fhResetDataUsageUI();
                try { closeSettingsPage(true); } catch (e) {}
                showFirebaseLogin('');
                showToastApp('Saved password cleared');
                if (typeof fbInitialized !== 'undefined' && fbInitialized && fb && fb.auth) {
                    fhSoftTimeout(fb.signOut(fb.auth), 2000).catch(() => {});
                }
            } catch (e) {
                console.warn('Clear password error:', e);
                showFirebaseLogin('');
                showToastApp('Error clearing password');
            } finally {
                if (btn) { btn.disabled = false; btn.textContent = 'Clear'; }
            }
        }
        window.clearSavedPasswordData = clearSavedPasswordData;

        async function clearAllAppData() {
            const btn = document.getElementById('settings-clear-confirm-btn');
            if (btn) { btn.disabled = true; btn.textContent = 'Clearing...'; }
            try {
                fhLoggedOutExplicitly = true;
                fhSessionActiveMemory = false;
                fhSessionPassword = null;
                fbReady = false;
                authWaitPromise = null;
                authWaitResolve = null;
                try { unsubscribeAllCloudListeners(); } catch (e) {}
                if (typeof fhRosterMirrorTimer !== 'undefined' && fhRosterMirrorTimer) {
                    clearTimeout(fhRosterMirrorTimer);
                    fhRosterMirrorTimer = null;
                }
                // Sweep ONLY Fre's own localStorage keys (keeps Mezmur, Education, and PWA install state safe).
                fhClearFreAuthKeys();
                try {
                    const allKeys = [];
                    for (let i = 0; i < window.localStorage.length; i++) {
                        const k = window.localStorage.key(i);
                        if (k) allKeys.push(k);
                    }
                    allKeys.forEach(k => {
                        if (
                            k.startsWith('fh_mezmur_') ||
                            k.startsWith('fh_education_') ||
                            k.startsWith('fh_pwa_installed_v1:') ||
                            k.startsWith('firebase:authUser') ||
                            k.startsWith('firebase:redirectUser') ||
                            k.startsWith('firebase:persistence') ||
                            (k.startsWith('fh_offline_auth_v1_') && k !== FH_OFFLINE_AUTH_KEY) ||
                            (k.startsWith('fh_session_active_v1_') && k !== FH_SESSION_ACTIVE_KEY) ||
                            (k.startsWith('fh_lazy_sync_mode_') && k !== FH_LAZY_KEY)
                        ) {
                            return;
                        }
                        try { window.localStorage.removeItem(k); } catch (e) {}
                    });
                } catch (e) {}
                try {
                    const sKeys = [];
                    for (let i = 0; i < window.sessionStorage.length; i++) {
                        const k = window.sessionStorage.key(i);
                        if (k && k !== 'fh_cache_clean_v14') sKeys.push(k);
                    }
                    sKeys.forEach(k => { try { window.sessionStorage.removeItem(k); } catch (e) {} });
                } catch (e) {}
                await fhSoftTimeout((async () => {
                    if (window.caches && caches.keys) {
                        const keys = await caches.keys();
                        await Promise.all(keys.map(k => caches.delete(k).catch(() => false)));
                    }
                })(), 1500);
                await fhSoftTimeout((async () => {
                    const db = await idbOpen();
                    await new Promise((res) => {
                        const tx = db.transaction(IDB_STORE, 'readwrite');
                        tx.objectStore(IDB_STORE).clear();
                        tx.oncomplete = res;
                        tx.onerror = res;
                        tx.onabort = res;
                    });
                    await idbSet('__fh_lazy_sync_mode__', '1');
                })(), 1500);
                if (typeof scanSessions === 'object' && scanSessions) {
                    Object.values(scanSessions).forEach(s => { if (s && s.timer) clearInterval(s.timer); });
                }
                try { if (typeof closeCam === 'function') closeCam(); } catch (e) {}
                try { if (typeof hideCountdownUI === 'function') hideCountdownUI(); } catch (e) {}
                students = [];
                scanSessions = {};
                if (typeof classScanDurations !== 'undefined') classScanDurations = {};
                currentClass = null;
                currentStudentId = null;
                base64Image = null;
                if (typeof editingStudentId !== 'undefined') editingStudentId = null;
                exportContext = null;
                confirmAction = null;
                _autoOpened = true;
                fhLoadedClasses = new Set();
                fhLoadedDetails = new Set();
                fhLoadedAttClasses = new Set();
                fhLoadedMarkClasses = new Set();
                fhLoadedHistoryClasses = new Set();
                fhLazyModeMemory = true;
                try { window.localStorage.setItem(FH_SESSION_ACTIVE_KEY, '0'); } catch (e) {}
                try { localStorage.setItem(FH_LAZY_KEY, '1'); } catch (e) {}
                ['class-students-container', 'student-id-card', 'attendance-table-body', 'history-list-container', 'history-table-container', 'updated-records-list', 'updated-records-detail'].forEach(domId => {
                    const el = document.getElementById(domId);
                    if (el) el.innerHTML = '';
                });
                _fhResetDataUsageUI();
                try { closeSettingsPage(true); } catch (e) {}
                try { refreshVisibleViews(); } catch (e) {}
                showFirebaseLogin('');
                showToastApp('All local data & password cleared');
                if (typeof fbInitialized !== 'undefined' && fbInitialized && fb && fb.auth) {
                    fhSoftTimeout(fb.signOut(fb.auth), 2000).catch(() => {});
                }
            } catch (e) {
                console.warn('Clear all error:', e);
                showFirebaseLogin('');
                showToastApp('Error clearing data');
            } finally {
                if (btn) { btn.disabled = false; btn.textContent = 'Clear'; }
            }
        }
        window.clearAllAppData = clearAllAppData;

        async function idbClearDataPreservingAuth() {
            try {
                const authRec = await idbGet('__fh_offline_auth__');
                const sessRec = await idbGet('__fh_session_active__');
                const db = await idbOpen();
                await new Promise((res, rej) => {
                    const tx = db.transaction(IDB_STORE, 'readwrite');
                    tx.objectStore(IDB_STORE).clear();
                    tx.oncomplete = res;
                    tx.onerror = () => rej(tx.error);
                    tx.onabort = () => rej(tx.error);
                });
                if (authRec) await idbSet('__fh_offline_auth__', authRec);
                if (sessRec !== undefined) await idbSet('__fh_session_active__', sessRec);
                await idbSet('__fh_lazy_sync_mode__', '1');
            } catch (e) {
                console.warn('IndexedDB clear warning:', e);
            }
            try {
                if (window.indexedDB && typeof window.indexedDB.databases === 'function') {
                    const dbs = await window.indexedDB.databases();
                    for (const info of (dbs || [])) {
                        const name = info && info.name ? String(info.name) : '';
                        if (!name || name === IDB_NAME) continue;
                        if (name === 'firebaseLocalStorageDb' || name.endsWith('AttendanceBackup') || name === 'freHaymanotBackup') continue;
                        try { window.indexedDB.deleteDatabase(name); } catch (de) {}
                    }
                }
            } catch (e) {}
        }

        async function confirmClearCache() {
            const btn = document.getElementById('settings-clear-confirm-btn');
            if (btn) { btn.disabled = true; btn.textContent = 'Clearing...'; }
            try {
                try { unsubscribeAllCloudListeners(); } catch (e) {}
                if (typeof fhRosterMirrorTimer !== 'undefined' && fhRosterMirrorTimer) {
                    clearTimeout(fhRosterMirrorTimer);
                    fhRosterMirrorTimer = null;
                }

                // 1. Clear browser CacheStorage & Service Worker registrations safely (never fail on WebView SecurityError)
                try {
                    if (window.caches && caches.keys) {
                        const keys = await caches.keys();
                        await Promise.all(keys.map(k => caches.delete(k).catch(() => false)));
                    }
                } catch (e) { console.warn('CacheStorage clear skipped:', e); }

                // 2. Sweep ALL APK/browser localStorage data keys (keep only login/session auth)
                try {
                    const allKeys = [];
                    for (let i = 0; i < window.localStorage.length; i++) {
                        const k = window.localStorage.key(i);
                        if (k) allKeys.push(k);
                    }
                    allKeys.forEach(k => {
                        if (k.startsWith('fh_offline_auth_v1_') ||
                            k.startsWith('fh_session_active_v1_') ||
                            k.startsWith('firebase:authUser') ||
                            k.startsWith('firebase:redirectUser') ||
                            k.startsWith('firebase:persistence') ||
                            (k.startsWith('fh_lazy_sync_mode_') && k !== FH_LAZY_KEY)) {
                            return;
                        }
                        try { window.localStorage.removeItem(k); } catch (e) {}
                    });
                } catch (e) { console.warn('localStorage sweep warning:', e); }

                // 3. Clear sessionStorage data keys (preserve reload guard)
                try {
                    const sKeys = [];
                    for (let i = 0; i < window.sessionStorage.length; i++) {
                        const k = window.sessionStorage.key(i);
                        if (k && k !== 'fh_cache_clean_v14') sKeys.push(k);
                    }
                    sKeys.forEach(k => { try { window.sessionStorage.removeItem(k); } catch (e) {} });
                } catch (e) {}

                // 4. Clear IndexedDB local data (keeping offline auth verifier)
                await idbClearDataPreservingAuth();

                // 5. Reset all in-memory state, timers, DOM lists, and enable selective on-demand download mode
                if (typeof scanSessions === 'object' && scanSessions) {
                    Object.values(scanSessions).forEach(s => { if (s && s.timer) clearInterval(s.timer); });
                }
                try { if (typeof closeCam === 'function') closeCam(); } catch (e) {}
                try { if (typeof hideCountdownUI === 'function') hideCountdownUI(); } catch (e) {}

                students = [];
                scanSessions = {};
                if (typeof classScanDurations !== 'undefined') classScanDurations = {};
                currentClass = null;
                currentStudentId = null;
                base64Image = null;
                if (typeof editingStudentId !== 'undefined') editingStudentId = null;
                exportContext = null;
                confirmAction = null;
                _autoOpened = true;
                fhLoadedClasses = new Set();
                fhLoadedDetails = new Set();
                fhLoadedAttClasses = new Set();
                fhLoadedMarkClasses = new Set();
                fhLoadedHistoryClasses = new Set();
                fhLazyModeMemory = true;
                try { localStorage.setItem(FH_LAZY_KEY, '1'); } catch (e) {}

                ['class-students-container', 'student-id-card', 'attendance-table-body', 'history-list-container', 'history-table-container', 'updated-records-list', 'updated-records-detail'].forEach(domId => {
                    const el = document.getElementById(domId);
                    if (el) el.innerHTML = '';
                });

                try { cancelClearCachePrompt(); } catch (e) {}
                try { closeSettingsPage(true); } catch (e) {}
                try { refreshVisibleViews(); } catch (e) {}
                showToastApp('All local data & cache cleared');
            } catch (e) {
                console.warn('Clear cache error:', e);
                showToastApp('Error clearing cache');
            } finally {
                if (btn) { btn.disabled = false; btn.textContent = 'Clear'; }
            }
        }
        window.confirmClearCache = confirmClearCache;

        // ---- Selective Lazy Cloud Fetchers (Never dump whole DB after Clear) ----
        function fhMergeStudentsIntoMemory(incomingList, preserveExistingFullDetails = true) {
            if (!Array.isArray(incomingList) || !incomingList.length) return;
            const byId = new Map();
            (Array.isArray(students) ? students : []).forEach(s => { if (s && s.id) byId.set(String(s.id), s); });
            incomingList.forEach(item => {
                if (!item || !item.id || SAMPLE_STUDENT_IDS.includes(String(item.id))) return;
                const id = String(item.id);
                const prev = byId.get(id);
                if (preserveExistingFullDetails && prev && !prev._summaryOnly && item._summaryOnly) {
                    byId.set(id, { ...prev, firstName: item.firstName ?? prev.firstName, lastName: item.lastName ?? prev.lastName, className: item.className ?? prev.className, sex: item.sex ?? prev.sex, attendanceGroup: item.attendanceGroup ?? prev.attendanceGroup });
                } else {
                    byId.set(id, item);
                }
            });
            students = Array.from(byId.values());
            try { localStorage.setItem('churchStudents', JSON.stringify(students)); } catch (e) {}
            try { if (typeof idbSet === 'function') idbSet('churchStudents', students); } catch (e) {}
        }

        function fhStudentSummary(st) {
            const out = {
                id: st.id,
                firstName: st.firstName || '',
                lastName: st.lastName || '',
                className: st.className || '',
                sex: st.sex || '',
                attendanceGroup: st.attendanceGroup || '',
                startMark: st.startMark || 1,
                _summaryOnly: true
            };
            return out;
        }

        async function fhSeedFreStudentIndexAndDetails(list) {
            if (!FH_APP_CFG.isFre || !fbReady || !navigator.onLine || !Array.isArray(list) || !list.length) return;
            try {
                const updates = {};
                list.forEach(st => {
                    if (!st || !st.id || SAMPLE_STUDENT_IDS.includes(String(st.id))) return;
                    const id = String(st.id);
                    const clean = Object.assign({}, st);
                    delete clean._summaryOnly;
                    updates['studentDetails/' + id] = clean;
                    const sum = fhStudentSummary(clean);
                    delete sum._summaryOnly;
                    const cls = getCleanClassNumber(clean.className);
                    if (cls) updates['studentIndexByClass/' + cls + '/' + id] = sum;
                    const grp = typeof attendanceGroupClassNumber === 'function' ? attendanceGroupClassNumber(clean.attendanceGroup) : 0;
                    if (grp >= 9 && grp <= 11) updates['studentIndexByClass/' + grp + '/' + id] = sum;
                });
                if (Object.keys(updates).length) {
                    await fb.update(fb.ref(fb.db), updates);
                    localStorage.setItem('fh_student_index_seeded_v2', '1');
                }
            } catch (e) {
                console.warn('Could not seed student index/details:', e);
            }
        }

        async function fhLazyFetchClassRoster(classNum) {
            const key = String(classNum);
            if (!isLazyMode() && !fhLoadedClasses.has(key) && classStudentsOf(classNum).length > 0) {
                fhLoadedClasses.add(key);
                return;
            }
            if (fhLoadedClasses.has(key)) return;
            if (!fbInitialized) await loadFirebase();
            if (!fbReady || !navigator.onLine) return;

            const wanted = Number(getCleanClassNumber(classNum));
            if (!Number.isInteger(wanted) || wanted < 1) return;

            try {
                if (FH_APP_CFG.isFre) {
                    const idxSnap = await fb.get(fbRef('studentIndexByClass/' + wanted));
                    if (idxSnap && idxSnap.exists()) {
                        const raw = idxSnap.val();
                        const list = (Array.isArray(raw) ? raw : Object.values(raw || {}))
                            .filter(Boolean)
                            .map(s => ({ ...s, _summaryOnly: true }));
                        fhMergeStudentsIntoMemory(list, true);
                        fhLoadedClasses.add(key);
                        return;
                    }
                    // One-time migration fallback if studentIndexByClass wasn't created yet
                    const allSnap = await fb.get(fb.studentsRef);
                    if (allSnap && allSnap.exists()) {
                        const allList = (Array.isArray(allSnap.val()) ? allSnap.val() : Object.values(allSnap.val() || {}))
                            .filter(s => s && !SAMPLE_STUDENT_IDS.includes(String(s.id)));
                        fhSeedFreStudentIndexAndDetails(allList).catch(() => {});
                        const matched = allList.filter(s => {
                            if (wanted >= 9 && wanted <= 11) {
                                return typeof attendanceGroupClassNumber === 'function' && attendanceGroupClassNumber(s.attendanceGroup) === wanted;
                            }
                            return Number(getCleanClassNumber(s.className)) === wanted;
                        }).map(s => fhStudentSummary(s));
                        fhMergeStudentsIntoMemory(matched, true);
                        fhLoadedClasses.add(key);
                    }
                } else {
                    // Mezmur & Education: roster mirror has no heavy pics; query by className when 1..8
                    let matched = [];
                    if (wanted >= 1 && wanted <= 8 && fb.query && fb.orderByChild && fb.equalTo) {
                        for (const candidate of ['Class ' + wanted, String(wanted)]) {
                            try {
                                const q = fb.query(fb.studentsRef, fb.orderByChild('className'), fb.equalTo(candidate));
                                const qSnap = await fb.get(q);
                                if (qSnap && qSnap.exists()) {
                                    const val = qSnap.val();
                                    const found = (Array.isArray(val) ? val : Object.values(val || {})).filter(Boolean);
                                    if (found.length) matched = matched.concat(found);
                                }
                            } catch (qe) {
                                console.warn('Indexed className query fallback:', qe);
                            }
                        }
                    }
                    if (!matched.length) {
                        const allSnap = await fb.get(fb.studentsRef);
                        if (allSnap && allSnap.exists()) {
                            const allList = (Array.isArray(allSnap.val()) ? allSnap.val() : Object.values(allSnap.val() || {}))
                                .filter(s => s && !SAMPLE_STUDENT_IDS.includes(String(s.id)));
                            matched = allList.filter(s => Number(getCleanClassNumber(s.className)) === wanted);
                        }
                    }
                    fhMergeStudentsIntoMemory(matched, true);
                    fhLoadedClasses.add(key);
                }
            } catch (e) {
                console.warn('Lazy class roster fetch failed:', e);
            }
        }

        async function fhLazyFetchSingleStudentDetail(id) {
            const sid = String(id || '');
            if (!sid) return null;
            const existing = students.find(s => String(s.id) === sid);
            if (existing && !existing._summaryOnly && !isLazyMode()) return existing;
            if (fhLoadedDetails.has(sid) && existing && !existing._summaryOnly) return existing;
            if (!fbInitialized) await loadFirebase();
            if (!fbReady || !navigator.onLine) return existing || null;

            try {
                if (FH_APP_CFG.isFre) {
                    const snap = await fb.get(fbRef('studentDetails/' + sid));
                    if (snap && snap.exists()) {
                        const full = { ...snap.val(), _summaryOnly: false };
                        fhMergeStudentsIntoMemory([full], false);
                        fhLoadedDetails.add(sid);
                        return full;
                    }
                    const allSnap = await fb.get(fb.studentsRef);
                    if (allSnap && allSnap.exists()) {
                        const allList = (Array.isArray(allSnap.val()) ? allSnap.val() : Object.values(allSnap.val() || {}))
                            .filter(Boolean);
                        fhSeedFreStudentIndexAndDetails(allList).catch(() => {});
                        const found = allList.find(s => String(s.id) === sid);
                        if (found) {
                            const full = { ...found, _summaryOnly: false };
                            fhMergeStudentsIntoMemory([full], false);
                            fhLoadedDetails.add(sid);
                            return full;
                        }
                    }
                }
            } catch (e) {
                console.warn('Lazy single student ID fetch failed:', e);
            }
            return existing || null;
        }

        async function fhLazyFetchClassAttendanceOrMarks(classNum, isMark) {
            const key = String(classNum);
            const loadedSet = isMark ? fhLoadedMarkClasses : fhLoadedAttClasses;
            await fhLazyFetchClassRoster(classNum);
            if (!isLazyMode() || loadedSet.has(key)) return;
            if (!fbInitialized) await loadFirebase();
            if (!fbReady || !navigator.onLine) return;

            const clsStudents = classStudentsOf(classNum);
            if (!clsStudents.length) { loadedSet.add(key); return; }

            try {
                const subNode = isMark ? 'marks/' : 'attendance/';
                const storeKey = isMark ? 'churchMarks' : 'churchAttendance';
                const current = readDataStore(storeKey);
                await Promise.all(clsStudents.map(async st => {
                    const sid = String(st.id);
                    const snap = await fb.get(fbRef(subNode + sid));
                    if (snap && snap.exists()) {
                        current[sid] = snap.val();
                    }
                }));
                applyingRemote = true;
                localStorage.setItem(storeKey, JSON.stringify(current));
                if (typeof idbSet === 'function') idbSet(storeKey, current);
                applyingRemote = false;
                loadedSet.add(key);
            } catch (e) {
                applyingRemote = false;
                console.warn('Lazy class data fetch failed:', e);
            }
        }

        async function fhLazyFetchClassHistory(classNum) {
            const key = String(classNum);
            if (!isLazyMode() || fhLoadedHistoryClasses.has(key)) return;
            if (!fbInitialized) await loadFirebase();
            if (!fbReady || !navigator.onLine) return;
            try {
                let data = {};
                if (fb.query && fb.orderByChild && fb.equalTo) {
                    try {
                        const q = fb.query(fb.historyRef, fb.orderByChild('classNum'), fb.equalTo(Number(classNum)));
                        const snap = await fb.get(q);
                        if (snap && snap.exists()) data = snap.val() || {};
                    } catch (qe) {
                        const snap = await fb.get(fb.historyRef);
                        if (snap && snap.exists()) {
                            const raw = snap.val() || {};
                            Object.entries(raw).forEach(([k, v]) => {
                                if (v && Number(v.classNum) === Number(classNum)) data[k] = v;
                            });
                        }
                    }
                }
                const cloud = Object.entries(data).filter(([, v]) => v !== null).map(([k, v]) => ({ firebaseKey: k, ...v }));
                const local = getHistory();
                const cloudIds = new Set(cloud.map(c => String(c.id)));
                const merged = local.filter(l => Number(l.classNum) !== Number(classNum) || (!l.firebaseKey && !cloudIds.has(String(l.id)))).concat(cloud);
                saveHistory(merged);
                fhLoadedHistoryClasses.add(key);
            } catch (e) {
                console.warn('Lazy class history fetch failed:', e);
            }
        }

        // ---- Universal Phone Back Button Manager ----
        function fhRecordViewChange(prevId, nextViewId) {
            if (_fhRestoringHistory || !nextViewId) return;
            if (nextViewId === 'home-root') {
                _fhViewStack = [];
                return;
            }
            if (!prevId || prevId === 'view-' + nextViewId) return;
            const prevView = prevId.replace(/^view-/, '');
            const picker = document.getElementById('attendance-class-picker');
            const prevPickerOpen = !!(prevView === 'attendance-root' && picker && !picker.classList.contains('hidden'));
            const top = _fhViewStack[_fhViewStack.length - 1];
            if (!top || top.view !== prevView || top.pickerOpen !== prevPickerOpen) {
                _fhViewStack.push({ view: prevView, pickerOpen: prevPickerOpen });
                if (_fhViewStack.length > 20) _fhViewStack.shift();
            }
        }

        function fhRestoreViewState(entry) {
            if (!entry || !entry.view) return false;
            _fhRestoringHistory = true;
            try {
                if (entry.view === 'attendance-root') {
                    const actions = document.getElementById('attendance-mode-actions');
                    const picker = document.getElementById('attendance-class-picker');
                    if (entry.pickerOpen) {
                        if (actions) actions.classList.add('hidden');
                        if (picker) picker.classList.remove('hidden');
                    } else if (typeof backToAttendanceModes === 'function') {
                        backToAttendanceModes();
                    }
                }
                showView(entry.view);
                if (typeof switchNavTabVisualOnly === 'function') {
                    if (entry.view === 'settings') switchNavTabVisualOnly('settings');
                    else if (['class-root', 'class-list', 'student-detail'].includes(entry.view)) switchNavTabVisualOnly('class');
                    else if (['attendance-root', 'attendance-list'].includes(entry.view)) switchNavTabVisualOnly('attendance');
                    else if (entry.view === 'new-root') switchNavTabVisualOnly('new');
                    else switchNavTabVisualOnly('');
                }
            } finally {
                _fhRestoringHistory = false;
            }
            return true;
        }

        function fhBackDepth() {
            const authOv = document.getElementById('fh-auth-overlay');
            if (authOv && authOv.classList.contains('active')) return 1;

            let depth = 0;
            for (const pid of ['att-time-popup', 'sex-picker', 'class-picker']) {
                const el = document.getElementById(pid);
                if (el && !el.classList.contains('hidden')) depth++;
            }
            const settingsView = document.getElementById('view-settings');
            const clearBox = document.getElementById('settings-clear-confirm-box');
            const duConfirm = document.getElementById('settings-data-usage-confirm');
            if (settingsView && !settingsView.classList.contains('hidden') && clearBox && !clearBox.classList.contains('hidden')) {
                depth++;
                if (duConfirm && !duConfirm.classList.contains('hidden')) depth++;
            }

            const modals = ['update-reason-modal', 'confirm-modal', 'archive-title-modal', 'export-title-modal', 'id-preview-overlay', 'camera-modal', 'history-view-modal', 'history-modal', 'updated-records-modal'];
            for (const mid of modals) {
                const el = document.getElementById(mid);
                if (el && el.classList.contains('active')) {
                    depth++;
                    if (mid === 'updated-records-modal') {
                        const detail = el.querySelector('#updated-records-detail');
                        if (detail && !detail.classList.contains('hidden')) depth++;
                    }
                }
            }
            const customModal = document.getElementById('customModal');
            if (customModal && !customModal.classList.contains('hidden')) depth++;

            const active = [...document.querySelectorAll('.app-view')].find(v => !v.classList.contains('hidden'));
            if (active && active.id !== 'view-home-root') {
                depth += Math.max(1, _fhViewStack.length);
                if (active.id === 'view-new-root') {
                    const step2 = document.getElementById('form-step-2');
                    if (step2 && !step2.classList.contains('hidden')) depth++;
                }
                if (FH_APP_CFG.isFre && active.id === 'view-attendance-root') {
                    const picker = document.getElementById('attendance-class-picker');
                    if (picker && !picker.classList.contains('hidden')) depth++;
                }
            }
            return Math.min(depth, 12);
        }

        function fhCanGoBack() {
            return fhBackDepth() > 0;
        }

        function fhSyncBackHistory(forceFallback = false) {
            try {
                const target = fhBackDepth();
                if (target <= 0) {
                    _fhGuardPushed = false;
                    return;
                }
                if (forceFallback && _fhGuardCount === 0) {
                    window.history.pushState({ fhGuard: true, d: 1 }, '');
                    _fhGuardCount = 1;
                    _fhGuardPushed = true;
                    return;
                }
                while (_fhGuardCount < target) {
                    _fhGuardCount++;
                    window.history.pushState({ fhGuard: true, d: _fhGuardCount }, '');
                }
                _fhGuardPushed = _fhGuardCount > 0;
            } catch (e) {}
        }

        function fhHandleBackStep() {
            const authOv = document.getElementById('fh-auth-overlay');
            if (authOv && authOv.classList.contains('active')) return true;

            // 1. Floating dropdown pickers
            for (const pid of ['att-time-popup', 'sex-picker', 'class-picker']) {
                const el = document.getElementById(pid);
                if (el && !el.classList.contains('hidden')) { el.classList.add('hidden'); return true; }
            }
            // 2. Topmost modals (strict z-index / visual stack order)
            const updReason = document.getElementById('update-reason-modal');
            if (updReason && updReason.classList.contains('active')) {
                updReason.classList.remove('active');
                delete updReason.dataset.sid; delete updReason.dataset.mi; delete updReason.dataset.type; delete updReason.dataset.old; delete updReason.dataset.permission;
                return true;
            }
            const confirmModal = document.getElementById('confirm-modal');
            if (confirmModal && confirmModal.classList.contains('active')) {
                confirmModal.classList.remove('active');
                confirmAction = null;
                return true;
            }
            const archiveMod = document.getElementById('archive-title-modal');
            if (archiveMod && archiveMod.classList.contains('active')) {
                archiveMod.classList.remove('active');
                return true;
            }
            const exportMod = document.getElementById('export-title-modal');
            if (exportMod && exportMod.classList.contains('active')) {
                exportMod.classList.remove('active');
                return true;
            }
            const idPrev = document.getElementById('id-preview-overlay');
            if (idPrev && idPrev.classList.contains('active')) {
                closeIDPreview();
                return true;
            }
            const camMod = document.getElementById('camera-modal');
            if (camMod && camMod.classList.contains('active')) {
                closeCam();
                return true;
            }
            const histViewMod = document.getElementById('history-view-modal');
            if (histViewMod && histViewMod.classList.contains('active')) {
                histViewMod.classList.remove('active');
                return true;
            }
            const histMod = document.getElementById('history-modal');
            if (histMod && histMod.classList.contains('active')) {
                histMod.classList.remove('active');
                return true;
            }
            const updRec = document.getElementById('updated-records-modal');
            if (updRec && updRec.classList.contains('active')) {
                const detail = updRec.querySelector('#updated-records-detail');
                const list = updRec.querySelector('#updated-records-list');
                if (detail && !detail.classList.contains('hidden')) {
                    detail.classList.add('hidden');
                    if (list) list.classList.remove('hidden');
                    return true;
                }
                updRec.classList.remove('active');
                return true;
            }
            const customMod = document.getElementById('customModal');
            if (customMod && !customMod.classList.contains('hidden')) {
                hideModal();
                return true;
            }

            // 3. In-view sub-steps (before leaving the view)
            const active = [...document.querySelectorAll('.app-view')].find(v => !v.classList.contains('hidden'));
            if (!active) return false;
            const id = active.id;

            if (id === 'view-settings') {
                const duConfirm = document.getElementById('settings-data-usage-confirm');
                if (duConfirm && !duConfirm.classList.contains('hidden')) {
                    cancelDataUsageConfirm();
                    return true;
                }
                const clearBox = document.getElementById('settings-clear-confirm-box');
                if (clearBox && !clearBox.classList.contains('hidden')) {
                    cancelClearCachePrompt();
                    return true;
                }
            }
            if (id === 'view-new-root') {
                const step2 = document.getElementById('form-step-2');
                if (step2 && !step2.classList.contains('hidden')) {
                    goToStep(1);
                    return true;
                }
                if (typeof editingStudentId !== 'undefined' && editingStudentId) {
                    cancelEditStudent();
                    return true;
                }
            }
            if (id === 'view-attendance-root' && FH_APP_CFG.isFre) {
                const picker = document.getElementById('attendance-class-picker');
                if (picker && !picker.classList.contains('hidden')) {
                    backToAttendanceModes();
                    return true;
                }
            }

            // 4. Real navigation stack return to exact previous screen
            if (_fhViewStack.length > 0) {
                const prev = _fhViewStack.pop();
                return fhRestoreViewState(prev);
            }

            // 5. Fallback hierarchy if stack is empty
            if (id === 'view-settings') {
                closeSettingsPage(true);
                return true;
            }
            if (id === 'view-student-detail') {
                backFromStudentDetail();
                return true;
            }
            if (id === 'view-class-list') {
                showView('class-root');
                return true;
            }
            if (id === 'view-class-root') {
                showView('home-root');
                return true;
            }
            if (id === 'view-attendance-list') {
                if (fhAttendanceFromPicker) {
                    const actions = document.getElementById('attendance-mode-actions');
                    const picker = document.getElementById('attendance-class-picker');
                    if (actions) actions.classList.add('hidden');
                    if (picker) picker.classList.remove('hidden');
                    showView('attendance-root');
                } else {
                    if (typeof backToAttendanceModes === 'function') backToAttendanceModes();
                    showView('attendance-root');
                }
                return true;
            }
            if (id === 'view-attendance-root') {
                showView('home-root');
                return true;
            }
            if (id === 'view-new-root') {
                showView('home-root');
                return true;
            }
            return false;
        }

        window.addEventListener('popstate', () => {
            if (_fhGuardCount > 0) _fhGuardCount--;
            _fhGuardPushed = _fhGuardCount > 0;
            const handled = fhHandleBackStep();
            if (handled && fhCanGoBack()) fhSyncBackHistory(true);
        });
        document.addEventListener('backbutton', (e) => {
            if (fhCanGoBack()) {
                e.preventDefault();
                e.stopPropagation();
                fhHandleBackStep();
                if (fhCanGoBack()) fhSyncBackHistory(true);
            }
        }, false);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && fhCanGoBack()) {
                e.preventDefault();
                fhHandleBackStep();
            }
        });
        document.addEventListener('click', () => { fhSyncBackHistory(); setTimeout(fhSyncBackHistory, 0); }, true);
        document.addEventListener('touchend', () => { fhSyncBackHistory(); setTimeout(fhSyncBackHistory, 0); }, { passive: true, capture: true });

        // Track sync completion after online login
        async function syncAfterOnlineAuth() {
            if (!fbReady) return;
            if (typeof migrateLegacyCloudData === 'function') await migrateLegacyCloudData();
            if (typeof migrateLocalHistoryToCloud === 'function') migrateLocalHistoryToCloud();
            if (typeof syncPendingHistoryToFirebase === 'function') await syncPendingHistoryToFirebase();
            if (typeof syncPendingHistoryDeletions === 'function') await syncPendingHistoryDeletions();
            // Always flush queued offline updates and deletes even in lazy mode.
            const hasFreDeletes = typeof getPendingStudentIds === 'function' && getPendingStudentIds('fh_pending_fre_deletes_v1').length > 0;
            const hasMirrorDeletes = typeof getPendingStudentIds === 'function' && getPendingStudentIds('fh_pending_mirror_deletes_v1').length > 0;
            if (localStorage.getItem('pending_students_sync') === '1' && ((Array.isArray(students) && students.length > 0) || hasFreDeletes)) await pushStudentsToFirebase();
            if (localStorage.getItem('pending_attendance_sync') === '1') await pushAttendanceToFirebase();
            if (localStorage.getItem('pending_marks_sync') === '1') await pushMarksToFirebase();
            if (FH_APP_CFG.isFre && typeof queueRosterMirrorSync === 'function' && (!isLazyMode() || localStorage.getItem(FH_PENDING_MIRROR_KEY) === '1' || hasMirrorDeletes)) {
                queueRosterMirrorSync();
            }
            if (!isLazyMode()) {
                if (typeof loadHistoryFromFirebase === 'function') loadHistoryFromFirebase();
                if (typeof subscribeCloudData === 'function') subscribeCloudData();
                if (FH_APP_CFG.isFre && Array.isArray(students) && students.length && localStorage.getItem('fh_student_index_seeded_v2') !== '1') {
                    fhSeedFreStudentIndexAndDetails(students).catch(() => {});
                }
            }
        }


        // Golden sync badge removed — data updates sync silently, no indicator shown.
        function setSyncBadge(state) { /* no-op: sync runs without any visual badge */ }

        function queueHistoryForSync(entry) {
            let p = JSON.parse(localStorage.getItem('att_pending_history') || '[]');
            if (!p.some(x => String(x.id) === String(entry.id))) p.push(entry);
            localStorage.setItem('att_pending_history', JSON.stringify(p));
        }
        function queueHistoryDeletion(key) {
            let p = JSON.parse(localStorage.getItem('att_pending_hist_del') || '[]');
            if (!p.includes(key)) p.push(key);
            localStorage.setItem('att_pending_hist_del', JSON.stringify(p));
        }
        function markEntrySynced(entryId, fbKey) {
            if (!fbKey) return;
            const hist = getHistory();
            const e = hist.find(h => String(h.id) === String(entryId));
            if (e) { e.firebaseKey = fbKey; saveHistory(hist); }
        }

        async function syncPendingHistoryToFirebase() {
            if (!fbReady || !navigator.onLine) return;
            let pending = JSON.parse(localStorage.getItem('att_pending_history') || '[]');
            pending = pending.filter((p, i, a) => a.findIndex(x => String(x.id) === String(p.id)) === i);
            if (!pending.length) return;
            setSyncBadge('syncing');
            const left = [];
            for (const entry of pending) {
                try { const r = await fb.push(fb.historyRef, entry); markEntrySynced(entry.id, r.key); }
                catch (e) { console.warn('History sync failed for', entry.id, e); left.push(entry); }
            }
            localStorage.setItem('att_pending_history', JSON.stringify(left));
            setSyncBadge(left.length ? 'off' : 'on');
        }

        async function syncPendingHistoryDeletions() {
            if (!fbReady || !navigator.onLine) return;
            if (localStorage.getItem('att_pending_hist_clear') === '1') {
                setSyncBadge('syncing');
                try { await fb.remove(fb.historyRef); localStorage.removeItem('att_pending_hist_clear'); setSyncBadge('on'); } catch (e) {}
                return;
            }
            const pending = JSON.parse(localStorage.getItem('att_pending_hist_del') || '[]');
            if (!pending.length) return;
            setSyncBadge('syncing');
            const left = [];
            for (const key of pending) { try { await fb.remove(fbRef(`history/${key}`)); } catch (e) { left.push(key); } }
            localStorage.setItem('att_pending_hist_del', JSON.stringify(left));
            setSyncBadge(left.length ? 'off' : 'on');
        }

        function migrateLocalHistoryToCloud() {
            const hist = getHistory();
            let p = JSON.parse(localStorage.getItem('att_pending_history') || '[]');
            const ids = new Set(p.map(x => String(x.id)));
            let added = false;
            hist.forEach(h => { if (!h.firebaseKey && !ids.has(String(h.id))) { p.push(h); added = true; } });
            if (added) localStorage.setItem('att_pending_history', JSON.stringify(p));
            return added;
        }

        // ---- IndexedDB backup database (keeps data when APK opens offline) ----
        // Every save goes to localStorage AND the IndexedDB database, so if the WebView
        // clears localStorage the data is restored from the database backup on next open.
        const IDB_NAME = 'freHaymanotBackup', IDB_STORE = 'kv';
        let _idbDb = null;
        function idbOpen() {
            return new Promise((resolve, reject) => {
                try {
                    if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
                    if (_idbDb) { resolve(_idbDb); return; }
                    const req = indexedDB.open(IDB_NAME, 1);
                    req.onupgradeneeded = () => { try { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE); } catch (e) {} };
                    req.onsuccess = () => { _idbDb = req.result; resolve(_idbDb); };
                    req.onerror = () => reject(req.error);
                } catch (e) { reject(e); }
            });
        }
        async function idbSet(key, val) {
            try {
                const db = await idbOpen();
                await new Promise((res, rej) => {
                    const tx = db.transaction(IDB_STORE, 'readwrite');
                    tx.objectStore(IDB_STORE).put(JSON.parse(JSON.stringify(val)), key);
                    tx.oncomplete = res; tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
                });
            } catch (e) { _idbDb = null; console.warn('DB backup save failed (' + key + '):', e); }
        }
        async function idbGet(key) {
            try {
                const db = await idbOpen();
                const v = await new Promise((res, rej) => {
                    const tx = db.transaction(IDB_STORE, 'readonly');
                    const r = tx.objectStore(IDB_STORE).get(key);
                    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
                });
                return v;
            } catch (e) { _idbDb = null; return undefined; }
        }
        async function restoreLocalBackup() {
            // If localStorage was wiped (e.g. APK WebView storage cleared), restore the
            // downloaded/saved data from the IndexedDB database so nothing is lost offline.
            try {
                let restored = false;
                const s = await idbGet('churchStudents');
                if (Array.isArray(s) && s.length && (!Array.isArray(students) || students.length === 0)) {
                    students = s.filter(x => !SAMPLE_STUDENT_IDS.includes(String(x && x.id)));
                    localStorage.setItem('churchStudents', JSON.stringify(students));
                    restored = true;
                }
                const a = await idbGet('churchAttendance');
                if (a && typeof a === 'object' && Object.keys(a).length && Object.keys(getAttendanceData()).length === 0) {
                    localStorage.setItem('churchAttendance', JSON.stringify(a));
                    restored = true;
                }
                const m = await idbGet('churchMarks');
                if (m && typeof m === 'object' && Object.keys(m).length && Object.keys(getMarksData()).length === 0) {
                    localStorage.setItem('churchMarks', JSON.stringify(m));
                    restored = true;
                }
                const h = await idbGet('churchAttHistory');
                if (Array.isArray(h) && h.length && getHistory().length === 0) {
                    localStorage.setItem('churchAttHistory', JSON.stringify(h));
                    restored = true;
                }
                for (const pendingKey of ['pending_students_sync', 'pending_attendance_sync', 'pending_marks_sync', 'fh_pending_roster_mirror_v1']) {
                    const pendingValue = await idbGet(pendingKey);
                    if (pendingValue === '1' && localStorage.getItem(pendingKey) !== '1') localStorage.setItem(pendingKey, '1');
                }
                for (const idQueueKey of ['pending_attendance_ids', 'pending_marks_ids', 'fh_pending_fre_deletes_v1', 'fh_pending_mirror_deletes_v1']) {
                    const queuedIds = await idbGet(idQueueKey);
                    if (Array.isArray(queuedIds) && queuedIds.length && !localStorage.getItem(idQueueKey)) {
                        localStorage.setItem(idQueueKey, JSON.stringify(queuedIds));
                    }
                }
                if (restored) {
                    refreshVisibleViews();
                    autoOpenFirstStudentID();
                    if (!isLazyMode()) setTimeout(() => { pushStudentsToFirebase(); pushAttendanceToFirebase(); pushMarksToFirebase(); queueRosterMirrorSync(); }, 3000); // restore this app's cloud and roster-only mirrors
                }
            } catch (e) { console.warn('Restore from database backup failed:', e); }
        }
        if (navigator.storage && navigator.storage.persist) { try { navigator.storage.persist(); } catch (e) {} }

        // ---- Students + Attendance cloud sync (cross-device) ----
        // Offline-first queue: every local change is marked pending BEFORE any cloud request.
        // The localStorage copy is immediate; IndexedDB is the durable offline backup.
        function markCloudPending(key) {
            localStorage.setItem(key, '1');
            if (typeof idbSet === 'function') idbSet(key, '1');
        }
        function clearCloudPending(key) {
            localStorage.removeItem(key);
            if (typeof idbSet === 'function') idbSet(key, null);
        }
        function getPendingStudentIds(queueKey) {
            try {
                const parsed = JSON.parse(localStorage.getItem(queueKey) || '[]');
                return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
            } catch (e) { return []; }
        }
        function addPendingStudentIds(queueKey, ids) {
            if (!Array.isArray(ids) || !ids.length) return;
            const merged = new Set(getPendingStudentIds(queueKey));
            ids.forEach(id => { if (id !== undefined && id !== null && String(id)) merged.add(String(id)); });
            const arr = Array.from(merged);
            try { localStorage.setItem(queueKey, JSON.stringify(arr)); } catch (e) {}
            if (typeof idbSet === 'function') idbSet(queueKey, arr);
        }
        function removePendingStudentIds(queueKey, syncedIds) {
            const done = new Set((Array.isArray(syncedIds) ? syncedIds : []).map(String));
            const remaining = getPendingStudentIds(queueKey).filter(id => !done.has(id));
            if (remaining.length) {
                try { localStorage.setItem(queueKey, JSON.stringify(remaining)); } catch (e) {}
                if (typeof idbSet === 'function') idbSet(queueKey, remaining);
            } else {
                try { localStorage.removeItem(queueKey); } catch (e) {}
                if (typeof idbSet === 'function') idbSet(queueKey, null);
            }
            return remaining.length;
        }

        // Roster-only mirrors: send essential student identity fields to the
        // Mezmur and Education attendance apps. Attendance, marks and history
        // are NEVER copied from this app to either project.
        const FH_ROSTER_FIELDS = ['id', 'firstName', 'lastName', 'className', 'sex', 'attendanceGroup', 'startMark'];
        const FH_PENDING_MIRROR_KEY = 'fh_pending_roster_mirror_v1';
        function getClass1to8Roster() {
            return (Array.isArray(students) ? students : [])
                .filter(s => s && s.id && !SAMPLE_STUDENT_IDS.includes(String(s.id)))
                .map(s => {
                    const out = {};
                    FH_ROSTER_FIELDS.forEach(key => {
                        if (s[key] === undefined || s[key] === null) return;
                        out[key] = key === 'attendanceGroup' ? normalizeAttendanceGroupLabel(s[key]) : s[key];
                    });
                    return out;
                });
        }

        const FH_EDUCATION_CONFIG = {
            apiKey: "AIzaSyD1lHyDr5V5hfF2g26r_UCtA-eBW1wSYcY",
            authDomain: "fre-haymanot-education.firebaseapp.com",
            databaseURL: "https://fre-haymanot-education-default-rtdb.firebaseio.com",
            projectId: "fre-haymanot-education",
            storageBucket: "fre-haymanot-education.firebasestorage.app",
            messagingSenderId: "272438198378",
            appId: "1:272438198378:web:fd4ccef4059fa01b378a13",
            measurementId: "G-3NPCKQM20Z"
        };
        const FH_MEZMUR_CONFIG = {
            apiKey: "AIzaSyD04fHNxP6e4WHIPszeYjDKgvXQuH5LSyI",
            authDomain: "fre-haymanot-mezmur.firebaseapp.com",
            databaseURL: "https://fre-haymanot-mezmur-default-rtdb.firebaseio.com",
            projectId: "fre-haymanot-mezmur",
            storageBucket: "fre-haymanot-mezmur.firebasestorage.app",
            messagingSenderId: "221261482893",
            appId: "1:221261482893:web:68b4424089ac07df524bc4",
            measurementId: "G-C8GM2XFWEX"
        };
        // Use the exact same named Firebase apps as Education.html and Mezmur.html
        // so persisted auth sessions on the same origin are automatically reused.
        const fhRosterMirrors = [
            { name: 'FreHaymanotEducation', config: FH_EDUCATION_CONFIG, path: 'freHaymanotEducation/students' },
            { name: 'FreHaymanotMezmur', config: FH_MEZMUR_CONFIG, path: 'freeHaymanotMezmur/students' }
        ];
        const fhRosterMirrorDbs = new Map();
        const fhRosterMirrorAuthPromises = new Map();
        let fhRosterMirrorTimer = null;

        function fhMirrorSoftWait(promise, ms = 2500) {
            return new Promise((resolve) => {
                let done = false;
                const finish = (v) => { if (!done) { done = true; clearTimeout(t); resolve(v); } };
                const t = setTimeout(() => finish(undefined), ms);
                Promise.resolve(promise).then(finish, () => finish(undefined));
            });
        }

        async function initRosterMirror(target) {
            if (fhRosterMirrorDbs.has(target.name)) return fhRosterMirrorDbs.get(target.name);
            try {
                const [fa, fdb, fAuth] = await Promise.all([
                    import("https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js"),
                    import("https://www.gstatic.com/firebasejs/13.2.0/firebase-database.js"),
                    import("https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js")
                ]);
                const existing = (typeof fa.getApps === 'function' ? fa.getApps() : []).find(a => a && a.name === target.name);
                const app = existing || fa.initializeApp(target.config, target.name);
                const db = fdb.getDatabase(app);
                const auth = fAuth.getAuth(app);
                const api = { ref: fdb.ref, set: fdb.set, get: fdb.get, db, auth, signInWithEmailAndPassword: fAuth.signInWithEmailAndPassword };
                fhRosterMirrorDbs.set(target.name, api);
                return api;
            } catch (e) {
                console.warn(target.name + ' is not ready:', e);
                return null;
            }
        }
        async function ensureMirrorSignedIn(target, api, password) {
            if (!api || !api.auth) return false;
            if (typeof api.auth.authStateReady === 'function') {
                await fhMirrorSoftWait(api.auth.authStateReady(), 2500);
            }
            if (api.auth.currentUser) return true;
            const pw = password || fhSessionPassword;
            if (!pw) return false;
            if (fhRosterMirrorAuthPromises.has(target.name)) {
                return fhRosterMirrorAuthPromises.get(target.name);
            }
            const p = (async () => {
                try {
                    const cred = await api.signInWithEmailAndPassword(api.auth, FH_APP_CFG.loginEmail, pw);
                    return !!(cred && cred.user);
                } catch (e) {
                    console.warn(target.name + ': auth failed:', e?.code || e?.message || e);
                    return false;
                } finally {
                    fhRosterMirrorAuthPromises.delete(target.name);
                }
            })();
            fhRosterMirrorAuthPromises.set(target.name, p);
            return p;
        }
        async function authenticateRosterMirrors(password) {
            if (!password || !navigator.onLine) return;
            let anySignedIn = false;
            await Promise.all(fhRosterMirrors.map(async target => {
                const api = await initRosterMirror(target);
                if (!api) return;
                const ok = await ensureMirrorSignedIn(target, api, password);
                if (ok) anySignedIn = true;
            }));
            if (anySignedIn) queueRosterMirrorSync();
        }

        async function pushRosterToAttendanceApps() {
            const localRoster = getClass1to8Roster();
            const pendingDeletes = getPendingStudentIds('fh_pending_mirror_deletes_v1');
            if (!localRoster.length && !pendingDeletes.length) return;
            if (!navigator.onLine || !fbReady) {
                try { localStorage.setItem(FH_PENDING_MIRROR_KEY, '1'); } catch (e) {}
                return;
            }
            let allSynced = true;
            await Promise.all(fhRosterMirrors.map(async target => {
                const api = await initRosterMirror(target);
                if (!api) { allSynced = false; return; }
                const authed = await ensureMirrorSignedIn(target, api, fhSessionPassword);
                if (!authed) { allSynced = false; return; }
                try {
                    let payload = localRoster;
                    if (isLazyMode()) {
                        const existingSnap = await api.get(api.ref(api.db, target.path));
                        const existingList = existingSnap && existingSnap.exists()
                            ? (Array.isArray(existingSnap.val()) ? existingSnap.val() : Object.values(existingSnap.val() || {}))
                            : [];
                        const byId = new Map(existingList.filter(Boolean).map(x => [String(x.id), x]));
                        localRoster.forEach(r => byId.set(String(r.id), r));
                        pendingDeletes.forEach(delId => byId.delete(String(delId)));
                        payload = Array.from(byId.values());
                    }
                    await api.set(api.ref(api.db, target.path), payload.length ? payload : null);
                } catch (e) {
                    allSynced = false;
                    console.warn(target.name + ': roster sync skipped:', e?.message || e);
                }
            }));
            try {
                if (allSynced) {
                    localStorage.removeItem(FH_PENDING_MIRROR_KEY);
                    removePendingStudentIds('fh_pending_mirror_deletes_v1', pendingDeletes);
                } else {
                    localStorage.setItem(FH_PENDING_MIRROR_KEY, '1');
                }
            } catch (e) {}
        }
        function queueRosterMirrorSync() {
            clearTimeout(fhRosterMirrorTimer);
            fhRosterMirrorTimer = setTimeout(pushRosterToAttendanceApps, 600);
        }
        window.addEventListener('online', queueRosterMirrorSync);
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && navigator.onLine && fbReady) {
                try {
                    if (localStorage.getItem(FH_PENDING_MIRROR_KEY) === '1') queueRosterMirrorSync();
                } catch (e) {}
            }
        });
        setTimeout(queueRosterMirrorSync, 2500);

        function persistStudents() {
            const snapshot = JSON.stringify(students);
            try { localStorage.setItem('churchStudents', snapshot); }
            catch (e) { console.warn('LocalStorage save failed:', e); }
            try {
                if (typeof idbSet === 'function') {
                    Promise.resolve(idbSet('churchStudents', students)).catch(e => console.warn('IndexedDB save failed:', e));
                }
            } catch (e) { console.warn('IndexedDB save failed:', e); }
            if (!applyingRemote) {
                try { markCloudPending('pending_students_sync'); } catch (e) { console.warn('Sync queue save failed:', e); }
            }
            try { pushStudentsToFirebase(); } catch (e) { console.warn('Cloud sync start failed:', e); }
            try { queueRosterMirrorSync(); } catch (e) { console.warn('Roster mirror queue failed:', e); }
        }
        async function pushStudentsToFirebase(onlyStudent = null) {
            if (!fbReady || !navigator.onLine || applyingRemote) return;
            setSyncBadge('syncing');
            try {
                if (isLazyMode()) {
                    const targets = onlyStudent ? [onlyStudent] : students.filter(s => s && !s._summaryOnly);
                    const pendingDeletes = getPendingStudentIds('fh_pending_fre_deletes_v1');
                    await fhSeedFreStudentIndexAndDetails(targets);
                    if (targets.length || pendingDeletes.length) {
                        const cloudSnap = await fb.get(fb.studentsRef);
                        const cloudArr = cloudSnap && cloudSnap.exists()
                            ? (Array.isArray(cloudSnap.val()) ? cloudSnap.val() : Object.values(cloudSnap.val() || {}))
                            : [];
                        const byId = new Map(cloudArr.filter(Boolean).map(x => [String(x.id), x]));
                        targets.forEach(t => {
                            const clean = Object.assign({}, t); delete clean._summaryOnly;
                            byId.set(String(clean.id), clean);
                        });
                        if (pendingDeletes.length) {
                            const delUpdates = {};
                            pendingDeletes.forEach(delId => {
                                const prev = byId.get(String(delId));
                                byId.delete(String(delId));
                                delUpdates['studentDetails/' + delId] = null;
                                if (prev) {
                                    const cls = getCleanClassNumber(prev.className);
                                    const grp = attendanceGroupClassNumber(prev.attendanceGroup);
                                    if (cls) delUpdates['studentIndexByClass/' + cls + '/' + delId] = null;
                                    if (grp >= 9 && grp <= 11) delUpdates['studentIndexByClass/' + grp + '/' + delId] = null;
                                } else {
                                    for (let b = 1; b <= 11; b++) delUpdates['studentIndexByClass/' + b + '/' + delId] = null;
                                }
                            });
                            if (Object.keys(delUpdates).length) await fb.update(fb.ref(fb.db), delUpdates);
                        }
                        const finalList = Array.from(byId.values());
                        await fb.set(fb.studentsRef, finalList.length ? finalList : null);
                        if (pendingDeletes.length) removePendingStudentIds('fh_pending_fre_deletes_v1', pendingDeletes);
                    }
                    clearCloudPending('pending_students_sync');
                    setSyncBadge('on');
                    return;
                }
                const pendingDeletes = getPendingStudentIds('fh_pending_fre_deletes_v1');
                const snapshot = JSON.stringify(students);
                await fb.set(fb.studentsRef, students.length ? JSON.parse(snapshot) : null);
                fhSeedFreStudentIndexAndDetails(students).catch(() => {});
                if (pendingDeletes.length) removePendingStudentIds('fh_pending_fre_deletes_v1', pendingDeletes);
                if (JSON.stringify(students) === snapshot) clearCloudPending('pending_students_sync');
                setSyncBadge('on');
            } catch (e) {
                markCloudPending('pending_students_sync');
                console.warn('Students sync failed; will retry when online:', e);
                setSyncBadge('off');
            }
        }
        async function pushAttendanceToFirebase(onlyStudentIds = null) {
            if (!fbReady || !navigator.onLine || applyingRemote) return;
            const data = getAttendanceData();
            setSyncBadge('syncing');
            try {
                const queuedIds = getPendingStudentIds('pending_attendance_ids');
                const explicitIds = Array.isArray(onlyStudentIds) && onlyStudentIds.length ? onlyStudentIds.map(String) : null;
                if (isLazyMode() || explicitIds || queuedIds.length) {
                    const ids = Array.from(new Set([...(explicitIds || []), ...queuedIds]));
                    const targetIds = ids.length ? ids : Object.keys(data);
                    const updates = {};
                    targetIds.forEach(sid => { updates[String(sid)] = data[sid] ?? null; });
                    if (Object.keys(updates).length) await fb.update(fb.attRef, updates);
                    const left = removePendingStudentIds('pending_attendance_ids', targetIds);
                    if (left === 0) clearCloudPending('pending_attendance_sync');
                } else {
                    const snapshot = JSON.stringify(data);
                    await fb.set(fb.attRef, JSON.parse(snapshot));
                    if (JSON.stringify(getAttendanceData()) === snapshot) {
                        clearCloudPending('pending_attendance_sync');
                        removePendingStudentIds('pending_attendance_ids', Object.keys(data));
                    }
                }
                setSyncBadge('on');
            } catch (e) {
                markCloudPending('pending_attendance_sync');
                console.warn('Attendance sync failed; will retry when online:', e);
                setSyncBadge('off');
            }
        }
        async function pushMarksToFirebase(onlyStudentIds = null) {
            if (!fbReady || !navigator.onLine || applyingRemote) return;
            const data = getMarksData();
            setSyncBadge('syncing');
            try {
                const queuedIds = getPendingStudentIds('pending_marks_ids');
                const explicitIds = Array.isArray(onlyStudentIds) && onlyStudentIds.length ? onlyStudentIds.map(String) : null;
                if (isLazyMode() || explicitIds || queuedIds.length) {
                    const ids = Array.from(new Set([...(explicitIds || []), ...queuedIds]));
                    const targetIds = ids.length ? ids : Object.keys(data);
                    const updates = {};
                    targetIds.forEach(sid => { updates[String(sid)] = data[sid] ?? null; });
                    if (Object.keys(updates).length) await fb.update(fb.markRef, updates);
                    const left = removePendingStudentIds('pending_marks_ids', targetIds);
                    if (left === 0) clearCloudPending('pending_marks_sync');
                } else {
                    const snapshot = JSON.stringify(data);
                    await fb.set(fb.markRef, JSON.parse(snapshot));
                    if (JSON.stringify(getMarksData()) === snapshot) {
                        clearCloudPending('pending_marks_sync');
                        removePendingStudentIds('pending_marks_ids', Object.keys(data));
                    }
                }
                setSyncBadge('on');
            } catch (e) {
                markCloudPending('pending_marks_sync');
                console.warn('Marks sync failed; will retry when online:', e);
                setSyncBadge('off');
            }
        }
        function refreshVisibleViews() {
            const visible = [...document.querySelectorAll('.app-view')].find(v => !v.classList.contains('hidden'));
            if (!visible) return;
            const id = visible.id;
            if (id === 'view-class-list') { const m = (document.getElementById('class-list-title').innerText.match(/\d+/) || [1])[0]; openClassStudents(m); }
            else if (id === 'view-student-detail') { if (currentStudentId) openStudentDetail(currentStudentId); }
            else if (id === 'view-attendance-list') { renderAttendanceTable(currentClass); }
        }
        function subscribeCloudData() {
            if (!fbReady || isLazyMode()) return;
            if (unsubscribeStudents) { try { unsubscribeStudents(); } catch (e) {} }
            unsubscribeStudents = fb.onValue(fb.studentsRef, (snap) => {
                if (localStorage.getItem('pending_students_sync') === '1' && Array.isArray(students) && students.length > 0) {
                    // Upload genuine local edits; never let an empty new device overwrite the cloud roster.
                    pushStudentsToFirebase();
                    return;
                }
                if (snap.exists()) {
                    let cloud = Array.isArray(snap.val()) ? snap.val() : Object.values(snap.val());
                    const filtered = cloud.filter(s => !SAMPLE_STUDENT_IDS.includes(String(s.id)));
                    if (filtered.length !== cloud.length) { // cloud contained sample entries -> remove them in cloud too
                        applyingRemote = true;
                        fb.set(fb.studentsRef, JSON.parse(JSON.stringify(filtered))).finally(() => { applyingRemote = false; });
                        cloud = filtered;
                    }
                    if (JSON.stringify(cloud) !== JSON.stringify(students)) {
                        applyingRemote = true;
                        students = cloud;
                        localStorage.setItem('churchStudents', JSON.stringify(students));
                        idbSet('churchStudents', students);
                        clearCloudPending('pending_students_sync');
                        applyingRemote = false;
                        refreshVisibleViews();
                        queueRosterMirrorSync();
                    }
                } else if (students.length) {
                    pushStudentsToFirebase(); // empty cloud -> seed it with local data
                }
            }, (err) => { console.error('Firebase students error:', err); });
            if (unsubscribeAtt) { try { unsubscribeAtt(); } catch (e) {} }
            unsubscribeAtt = fb.onValue(fb.attRef, (snap) => {
                if (localStorage.getItem('pending_attendance_sync') === '1') {
                    // Preserve offline attendance marks/changes and upload them first.
                    pushAttendanceToFirebase();
                    return;
                }
                if (snap.exists()) {
                    let cloud = snap.val();
                    let hadSamples = false;
                    SAMPLE_STUDENT_IDS.forEach(id => { if (id in cloud) { delete cloud[id]; hadSamples = true; } });
                    if (hadSamples) { applyingRemote = true; fb.set(fb.attRef, cloud).finally(() => { applyingRemote = false; }); }
                    if (JSON.stringify(cloud) !== JSON.stringify(getAttendanceData())) {
                        applyingRemote = true;
                        localStorage.setItem('churchAttendance', JSON.stringify(cloud));
                        idbSet('churchAttendance', cloud);
                        applyingRemote = false;
                        refreshVisibleViews();
                    }
                } else {
                    const d = getAttendanceData();
                    if (Object.keys(d).length) pushAttendanceToFirebase(); // seed cloud with local marks
                }
            }, (err) => { console.error('Firebase attendance error:', err); });
            if (unsubscribeMarks) { try { unsubscribeMarks(); } catch (e) {} }
            unsubscribeMarks = fb.onValue(fb.markRef, (snap) => {
                if (localStorage.getItem('pending_marks_sync') === '1') {
                    pushMarksToFirebase();
                    return;
                }
                if (snap.exists()) {
                    const cloud = snap.val() || {};
                    if (JSON.stringify(cloud) !== JSON.stringify(getMarksData())) {
                        applyingRemote = true;
                        localStorage.setItem('churchMarks', JSON.stringify(cloud));
                        idbSet('churchMarks', cloud);
                        applyingRemote = false;
                        refreshVisibleViews();
                    }
                } else {
                    const data = getMarksData();
                    if (Object.keys(data).length) pushMarksToFirebase();
                }
            }, (err) => { console.error('Firebase marks error:', err); });
        }

        function loadHistoryFromFirebase() {
            if (!fbReady || !navigator.onLine || isLazyMode()) return;
            if (unsubscribeHistory) { try { unsubscribeHistory(); } catch (e) {} }
            unsubscribeHistory = fb.onValue(fb.historyRef, (snap) => {
                const data = snap.exists() ? snap.val() : {};
                const cloud = [];
                for (const [k, v] of Object.entries(data)) { if (v !== null) cloud.push({ firebaseKey: k, ...v }); }
                const local = getHistory();
                const cloudIds = new Set(cloud.map(c => String(c.id)));
                const merged = cloud.concat(local.filter(l => !l.firebaseKey && !cloudIds.has(String(l.id))));
                saveHistory(merged);
                let pending = JSON.parse(localStorage.getItem('att_pending_history') || '[]');
                const fp = pending.filter(p => !cloudIds.has(String(p.id)));
                if (fp.length !== pending.length) localStorage.setItem('att_pending_history', JSON.stringify(fp));
                if (historyModalEl.classList.contains('active')) renderHistoryList();
            }, (err) => { console.error("Firebase history error:", err); });
        }

        function deleteHistoryItem(item) {
            saveHistory(getHistory().filter(h => h.id !== item.id));
            let pending = JSON.parse(localStorage.getItem('att_pending_history') || '[]');
            pending = pending.filter(p => String(p.id) !== String(item.id));
            localStorage.setItem('att_pending_history', JSON.stringify(pending));
            if (item.firebaseKey) {
                if (fbReady && navigator.onLine) {
                    setSyncBadge('syncing');
                    fb.remove(fbRef(`history/${item.firebaseKey}`)).then(() => setSyncBadge('on')).catch(() => { queueHistoryDeletion(item.firebaseKey); setSyncBadge('off'); });
                } else queueHistoryDeletion(item.firebaseKey);
            }
            renderHistoryList();
            showToastApp('History deleted');
        }

        async function migrateLegacyCloudData() {
            if (!fbReady || isLazyMode() || localStorage.getItem('fh_cloud_mark_split_v1') === '1') return;
            try {
                const [attendanceSnap, marksSnap] = await Promise.all([fb.get(fb.attRef), fb.get(fb.markRef)]);
                const legacy = attendanceSnap.exists() ? (attendanceSnap.val() || {}) : {};
                const cloudMarks = marksSnap.exists() ? (marksSnap.val() || {}) : {};
                if (Object.keys(legacy).length) {
                    try { localStorage.setItem('churchAttendance_cloud_legacy_backup', JSON.stringify(legacy)); } catch (e) {}
                    try { await fb.set(fbRef('legacy/attendanceBackup'), legacy); } catch (backupError) { console.warn('Cloud legacy backup copy failed:', backupError); }
                    // Existing cloud Marks win; local Marks win over both.
                    const merged = Object.assign({}, legacy, cloudMarks, getMarksData());
                    await fb.set(fb.markRef, merged);
                    await fb.set(fb.attRef, {});
                    localStorage.setItem('churchMarks', JSON.stringify(merged));
                    if (typeof idbSet === 'function') idbSet('churchMarks', merged);
                    clearCloudPending('pending_marks_sync');
                }
                localStorage.setItem('fh_cloud_mark_split_v1', '1');
            } catch (e) {
                console.warn('Legacy cloud Mark/Attendance split will retry:', e);
            }
        }

        async function initFirebaseSync() {
            const ok = await loadFirebase();
            await waitForFirebaseLogin();
            if (ok && fbReady && navigator.onLine) {
                await syncAfterOnlineAuth();
            }
        }
        let _fhFlushInFlight = false;
        function fhHasPendingCloudSync() {
            try {
                if (localStorage.getItem('pending_students_sync') === '1') return true;
                if (localStorage.getItem('pending_attendance_sync') === '1') return true;
                if (localStorage.getItem('pending_marks_sync') === '1') return true;
                if (localStorage.getItem(FH_PENDING_MIRROR_KEY) === '1') return true;
                if (getPendingStudentIds('fh_pending_fre_deletes_v1').length > 0) return true;
                if (getPendingStudentIds('fh_pending_mirror_deletes_v1').length > 0) return true;
                const ph = JSON.parse(localStorage.getItem('att_pending_history') || '[]');
                if (Array.isArray(ph) && ph.length > 0) return true;
                const pd = JSON.parse(localStorage.getItem('att_pending_hist_del') || '[]');
                if (Array.isArray(pd) && pd.length > 0) return true;
            } catch (e) {}
            return false;
        }
        async function fhFlushPendingSyncQueue(forceFullSync = false) {
            if (_fhFlushInFlight || !navigator.onLine) return;
            if (!forceFullSync && !fhHasPendingCloudSync()) return;
            _fhFlushInFlight = true;
            try {
                if (!fbInitialized) await loadFirebase();
                if (fbInitialized && fb) {
                    if (!fbReady && fhIsSessionActive()) {
                        const u = fb.auth && fb.auth.currentUser;
                        if (u && u.uid === FH_APP_CFG.allowedUid) {
                            fbReady = true;
                        } else if (fhSessionPassword) {
                            try {
                                const cred = await fb.signInWithEmailAndPassword(fb.auth, FH_APP_CFG.loginEmail, fhSessionPassword);
                                if (cred && cred.user && cred.user.uid === FH_APP_CFG.allowedUid) {
                                    fbReady = true;
                                    if (FH_APP_CFG.isFre && typeof authenticateRosterMirrors === 'function') {
                                        authenticateRosterMirrors(fhSessionPassword).catch(() => {});
                                    }
                                }
                            } catch (e) {}
                        }
                    }
                    if (fbReady) {
                        await syncAfterOnlineAuth();
                    }
                }
            } finally {
                _fhFlushInFlight = false;
            }
        }
        window.addEventListener('online', () => { fhFlushPendingSyncQueue(true); });
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && navigator.onLine) fhFlushPendingSyncQueue(false);
        });
        setInterval(() => {
            if (navigator.onLine && fhHasPendingCloudSync()) fhFlushPendingSyncQueue(false);
        }, 20000);

        // ---- Archive (Move to History) ----
        function onArchiveClick() {
            if (!currentClass) return;
            if (!classStudentsOf(currentClass).length) { showToastApp('No students in this class'); return; }
            if (!classHasMarks(currentClass)) { showToastApp('No attendance data to archive'); return; }
            showConfirm('Move to History', `Move Class ${currentClass} marks to History? The attendance table will be reset.`, () => {
                archiveTitleInput.value = '';
                archiveModal.classList.add('active');
                if (typeof fhSyncBackHistory === 'function') fhSyncBackHistory();
                archiveTitleInput.focus();
            });
        }
        document.getElementById('archive-save-btn').onclick = () => {
            const t = archiveTitleInput.value.trim();
            if (!t) { showToastApp('Enter a title'); return; }
            archiveModal.classList.remove('active');
            doMoveToHistory(getActiveAttendanceClass(), t, getActiveAttendanceMode());
        };
        document.getElementById('archive-cancel-btn').onclick = () => archiveModal.classList.remove('active');

        function doMoveToHistory(classNum, title, archiveMode = attendanceMode) {
            const mx = Math.max(maxMarkOfClass(classNum, archiveMode), 1);
            const d = getDataForMode(archiveMode);
            const rows = classStudentsOf(classNum).slice().sort((a, b) => a.firstName.localeCompare(b.firstName)).map(s => {
                const marks = d[s.id] || Array(26).fill('');
                let total = 0; for (let i = 0; i < 26; i++) total += parseInt(marks[i] || '0') || 0;
                return {
                    name: `${s.firstName} ${s.lastName}`,
                    gender: s.sex ? s.sex.charAt(0) : '-',
                    marks: Array.from({ length: 26 }, (_, i) => String(marks[i] ?? '')),
                    total: String(total),
                    percent: ((total / (mx * 50)) * 100).toFixed(1)
                };
            });
            const entry = { id: Date.now().toString(), title, date: new Date().toISOString(), count: rows.length, classNum: Number(classNum), archiveMode: archiveMode === 'mark' ? 'mark' : 'attendance', maxMark: mx, data: rows };
            const hist = getHistory(); hist.push(entry); saveHistory(hist);
            queueHistoryForSync(entry);
            classStudentsOf(classNum).forEach(s => { d[s.id] = Array(26).fill(''); });
            if (archiveMode === 'mark') saveMarksData(d); else saveAttendanceData(d);
            const ms = scanSessions[classNum];
            if (ms) {
                if (ms.timer) clearInterval(ms.timer);
                delete scanSessions[classNum]; persistSession();
                if (currentClass == classNum) { camLock = false; closeCam(); hideCountdownUI(); }
            }
            updateScanBtnUI();
            if (currentClass == classNum) renderAttendanceTable(classNum);
            if (fbReady && navigator.onLine) { syncPendingHistoryToFirebase(); showToastApp('Moved to History!'); }
            else showToastApp('Saved \u2014 will sync when online');
        }

        // ---- History modal ----
        function openHistoryModal() {
            renderHistoryList();
            historyModalEl.classList.add('active');
            fhSyncBackHistory();
            if (isLazyMode() && currentClass != null && !fhLoadedHistoryClasses.has(String(currentClass))) {
                const container = document.getElementById('history-list-container');
                if (container && getHistory().filter(item => Number(item.classNum) === Number(currentClass)).length === 0) {
                    container.innerHTML = '<div style="text-align:center;color:#a5b4fc;margin-top:50px;grid-column:1/-1">Loading history...</div>';
                }
                fhLazyFetchClassHistory(currentClass).then(() => {
                    if (historyModalEl.classList.contains('active')) renderHistoryList();
                });
            }
        }
        function renderHistoryList() {
            const container = document.getElementById('history-list-container');
            const clearAllBtn = document.getElementById('clear-all-history-btn');
            const allHistory = getHistory();
            const activeArchiveMode = getActiveAttendanceMode() === 'mark' ? 'mark' : 'attendance';
            const hist = allHistory.filter(item =>
                Number(item.classNum) === Number(currentClass) &&
                (item.archiveMode || 'attendance') === activeArchiveMode
            ).sort((a, b) => new Date(b.date) - new Date(a.date));
            container.innerHTML = '';
            if (clearAllBtn) clearAllBtn.classList.toggle('hidden', hist.length === 0);
            if (!hist.length) { container.innerHTML = '<div style="text-align:center;color:#9ca3af;margin-top:50px;grid-column:1/-1">No history found.</div>'; return; }
            hist.forEach(item => {
                const card = document.createElement('div'); card.className = 'history-item';
                card.innerHTML = `<div class="history-item-title">${item.title}</div><div class="history-item-meta">Class ${item.classNum} \u00b7 ${new Date(item.date).toLocaleString()}</div><div class="history-item-count">${item.count} Students</div><div class="history-item-actions"><button class="history-action-btn h-view"><i class="fa-solid fa-eye"></i> View</button><button class="history-action-btn h-download"><i class="fa-solid fa-download"></i></button><button class="history-action-btn h-delete"><i class="fa-solid fa-trash"></i></button></div>`;
                card.querySelector('.h-view').onclick = () => viewHistoryItem(item);
                card.querySelector('.h-download').onclick = () => openExportModal('history', item);
                card.querySelector('.h-delete').onclick = () => showConfirm('Delete History', `Delete "${item.title}"? This cannot be undone.`, () => { deleteHistoryItem(item); });
                container.appendChild(card);
            });
        }
        document.getElementById('history-close-btn').onclick = () => historyModalEl.classList.remove('active');
        document.getElementById('history-view-close-btn').onclick = () => historyViewModalEl.classList.remove('active');
        document.getElementById('clear-all-history-btn').onclick = () => showConfirm(
            'Clear Class ' + currentClass + ' ' + (getActiveAttendanceMode() === 'mark' ? 'Mark' : 'Attendance') + ' History',
            'Delete only this Class ' + currentClass + ' ' + (getActiveAttendanceMode() === 'mark' ? 'Mark' : 'Attendance') + ' archive? Other classes and the other view will not be affected.',
            async () => {
                const activeArchiveMode = getActiveAttendanceMode() === 'mark' ? 'mark' : 'attendance';
                const belongsToThisView = item =>
                    Number(item.classNum) === Number(currentClass) &&
                    (item.archiveMode || 'attendance') === activeArchiveMode;
                const removed = getHistory().filter(belongsToThisView);
                saveHistory(getHistory().filter(item => !belongsToThisView(item)));
                let pending = JSON.parse(localStorage.getItem('att_pending_history') || '[]');
                pending = pending.filter(item => !belongsToThisView(item));
                localStorage.setItem('att_pending_history', JSON.stringify(pending));
                for (const item of removed) {
                    if (item.firebaseKey) {
                        if (fbReady && navigator.onLine) {
                            try { await fb.remove(fbRef(`history/${item.firebaseKey}`)); }
                            catch (e) { queueHistoryDeletion(item.firebaseKey); }
                        } else queueHistoryDeletion(item.firebaseKey);
                    }
                }
                renderHistoryList();
                showToastApp('Class ' + currentClass + ' ' + (activeArchiveMode === 'mark' ? 'Mark' : 'Attendance') + ' history cleared');
            }
        );

        function viewHistoryItem(item) { setTimeout(fhSyncBackHistory, 0);
            document.getElementById('h-view-title').textContent = `${item.title} (Class ${item.classNum})`;
            const sorted = [...item.data].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
            let h = '<table class="att-table" style="background:#080808"><thead><tr><th>#</th><th>Full Name</th><th>Gender</th>';
            for (let i = 1; i <= 26; i++) h += `<th>M${i}</th>`;
            h += '<th>TM</th><th>%</th></tr></thead><tbody>';
            sorted.forEach((s, i) => {
                h += `<tr><td style="color:#9ca3af">${i + 1}</td><td style="text-align:left;padding-left:15px">${s.name}</td><td>${s.gender}</td>`;
                let firstIdx = -1;
                for (let fi = 0; fi < 26; fi++) { if (String(s.marks[fi] ?? '') !== '') { firstIdx = fi; break; } }
                s.marks.forEach((v, mi) => {
                    if (v !== '') h += `<td><span style="color:${MARK_COLORS[v] || '#f3f4f6'};font-weight:bold">${v}</span></td>`;
                    else if (firstIdx > 0 && mi < firstIdx) h += `<td><span style="color:#6b7280;font-weight:bold">0</span></td>`;
                    else h += '<td></td>';
                });
                h += `<td style="color:#a5b4fc;font-weight:bold">${s.total}</td><td style="color:#a5b4fc;font-weight:bold">${String(s.percent).replace('%', '')}</td></tr>`;
            });
            h += '</tbody></table>';
            document.getElementById('history-table-container').innerHTML = h;
            historyViewModalEl.classList.add('active');
            if (typeof fhSyncBackHistory === 'function') fhSyncBackHistory();
        }

        // ---- Export modal ----
        function openExportModal(mode, item) {
            exportContext = { mode, item: item || null, classNum: currentClass };
            const header = document.getElementById('export-header');
            const mainInputs = document.getElementById('export-main-inputs');
            document.getElementById('doc-percent-filter').value = '0';
            if (mode === 'history' && item) {
                header.textContent = 'Export ' + item.title;
                mainInputs.style.display = 'none';
            } else {
                header.textContent = 'Export Document';
                mainInputs.style.display = 'block';
                document.getElementById('doc-page-title').value = '';
                document.getElementById('doc-file-title').value = '';
            }
            exportModal.classList.add('active');
            if (typeof fhSyncBackHistory === 'function') fhSyncBackHistory();
        }
        document.getElementById('export-cancel-btn').onclick = () => exportModal.classList.remove('active');
        document.getElementById('export-download-btn').onclick = () => {
            const pf = parseInt(document.getElementById('doc-percent-filter').value) || 0;
            if (exportContext && exportContext.mode === 'history' && exportContext.item) {
                const item = exportContext.item;
                const mx = Math.max(item.maxMark || 0, 1);
                const headers = ['#', 'Full Name', 'G']; for (let i = 1; i <= mx; i++) headers.push('M' + i); headers.push('TM'); headers.push('%');
                const sorted = [...item.data].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
                const data = [];
                sorted.forEach(s => {
                    if (parseFloat(s.percent) >= pf) {
                        const r = [String(data.length + 1), s.name, s.gender];
                        for (let m = 0; m < mx; m++) r.push(s.marks[m] || '');
                        r.push(String(s.total)); r.push(String(s.percent).replace('%', ''));
                        data.push(r);
                    }
                });
                if (!data.length) { showToastApp('No data for this filter'); return; }
                genDocx(item.title, item.title.replace(/[^a-z0-9]/gi, '_'), { headers, data, maxMark: mx });
            } else {
                const pt = document.getElementById('doc-page-title').value.trim(), ft = document.getElementById('doc-file-title').value.trim();
                if (!pt || !ft) { showToastApp('Enter page title and file name'); return; }
                genDocx(pt, ft, null, pf);
            }
            exportModal.classList.remove('active');
        };

        function getTableData(classNum, filterPct) {
            const d = getDataForMode(getActiveAttendanceMode());
            const sts = classStudentsOf(classNum).slice().sort((a, b) => a.firstName.localeCompare(b.firstName));
            if (!sts.length) return null;
            const mx = Math.max(maxMarkOfClass(classNum), 1);
            const headers = ['#', 'Full Name', 'G']; for (let i = 1; i <= mx; i++) headers.push('M' + i); headers.push('TM'); headers.push('%');
            const data = []; let c = 1;
            sts.forEach(s => {
                const marks = d[s.id] || [];
                let total = 0; for (let i = 0; i < 26; i++) total += parseInt(marks[i] || '0') || 0;
                const pct = parseFloat(((total / (mx * 50)) * 100).toFixed(1));
                if (pct >= filterPct) {
                    const r = [String(c), `${s.firstName} ${s.lastName}`, s.sex ? s.sex.charAt(0) : '-'];
                    for (let m = 0; m < mx; m++) r.push(String(marks[m] ?? ''));
                    r.push(String(total)); r.push(String(pct));
                    data.push(r); c++;
                }
            });
            return data.length ? { headers, data, maxMark: mx } : null;
        }

        function genDocx(docTitle, fileTitle, pre, filterPct) {
            try {
                const td = pre || getTableData(currentClass, filterPct || 0);
                if (!td || !td.data.length) { showToastApp("No data"); return; }
                const { headers, data, maxMark } = td;
                const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                const markCount = maxMark || (headers.length - 5);
                const orient = markCount > 13 ? 'landscape' : 'portrait';
                let pw, ph; if (orient === 'portrait') { pw = 11906; ph = 16838; } else { pw = 16838; ph = 11906; }
                const margin = 1440; const usable = (orient === 'portrait' ? pw : ph) - margin * 2;
                const nameIdx = headers.indexOf('Full Name');
                const markCols = headers.filter(h => h !== '#' && h !== 'Full Name' && h !== 'G' && h !== 'TM' && h !== '%').length;
                const nameW = Math.min(Math.max(Math.floor(usable * 0.22), 1200), 3500);
                const numW = Math.min(Math.floor(usable * 0.04), 600);
                const tmW = Math.min(Math.floor(usable * 0.05), 700);
                const pctW = Math.min(Math.floor(usable * 0.06), 800);
                const remaining = usable - nameW - numW - tmW - pctW;
                const markW = Math.min(Math.max(Math.floor(remaining / Math.max(markCols, 1)), 300), 600);
                const colWidths = headers.map(h => {
                    if (h === '#') return numW; if (h === 'Full Name') return nameW;
                    if (h === 'G') return numW; if (h === 'TM') return tmW;
                    if (h === '%') return pctW; return markW;
                });
                const totalW = colWidths.reduce((a, b) => a + b, 0);

                function makeCell(text, isHeader, colIdx) {
                    const w = colWidths[colIdx] || 500;
                    const isTM = headers[colIdx] === 'TM';
                    const isPct = headers[colIdx] === '%';
                    const isName = colIdx === nameIdx;
                    const isMarkHeader = isHeader && /^M\d+$/.test(text);
                    let bg, co, bold, jc;
                    if (isHeader) {
                        bg = (isTM || isPct) ? '3730A3' : '4F46E5';
                        co = 'FFFFFF';
                        bold = '<w:b/>'; jc = 'center';
                    } else {
                        bg = (isTM || isPct) ? 'EEF2FF' : 'FFFFFF';
                        co = (isTM || isPct) ? '312E81' : '000000';
                        bold = ''; jc = isName ? 'left' : 'center';
                    }
                    if (isMarkHeader) {
                        const num = text.substring(1);
                        return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="' + bg + '"/></w:tcPr><w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="30" w:after="0" w:line="200" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="18"/><w:szCs w:val="18"/><w:color w:val="' + co + '"/><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/></w:rPr><w:t>M</w:t></w:r></w:p><w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="10" w:after="30" w:line="220" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="18"/><w:szCs w:val="18"/><w:color w:val="' + co + '"/><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/></w:rPr><w:t>' + esc(num) + '</w:t></w:r></w:p></w:tc>';
                    }
                    return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="' + bg + '"/></w:tcPr><w:p><w:pPr><w:jc w:val="' + jc + '"/><w:spacing w:before="20" w:after="20"/></w:pPr><w:r><w:rPr>' + bold + '<w:sz w:val="18"/><w:szCs w:val="18"/><w:color w:val="' + co + '"/><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/></w:rPr><w:t xml:space="preserve">' + esc(text) + '</w:t></w:r></w:p></w:tc>';
                }

                const headerRow = headers.map((h, i) => makeCell(h, true, i)).join('');
                const dataRows = data.map(row => '<w:tr>' + row.map((c, i) => makeCell(c, false, i)).join('') + '</w:tr>').join('');
                const gridCols = colWidths.map(w => '<w:gridCol w:w="' + w + '"/>').join('\n');
                const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:wpc="http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:w10="urn:schemas-microsoft-com:office:word" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" xmlns:w15="http://schemas.microsoft.com/office/word/2012/wordml" xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" xmlns:wne="http://schemas.microsoft.com/office/word/2006/wordml" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" mc:Ignorable="w14 wp14"><w:body><w:p><w:pPr><w:jc w:val="center"/><w:spacing w:after="200"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="32"/><w:szCs w:val="32"/><w:color w:val="4F46E5"/><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/></w:rPr><w:t>' + esc(docTitle) + '</w:t></w:r></w:p><w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="' + totalW + '" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="999999"/><w:left w:val="single" w:sz="4" w:space="0" w:color="999999"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="999999"/><w:right w:val="single" w:sz="4" w:space="0" w:color="999999"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="999999"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="999999"/></w:tblBorders><w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="40" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="40" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + gridCols + '</w:tblGrid><w:tr><w:trPr><w:tblHeader/></w:trPr>' + headerRow + '</w:tr>' + dataRows + '</w:tbl><w:sectPr><w:pgSz w:w="' + pw + '" w:h="' + ph + '" w:orient="' + orient + '"/><w:pgMar w:top="' + margin + '" w:right="' + margin + '" w:bottom="' + margin + '" w:left="' + margin + '" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>';
                const ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
                const rl = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
                const blob = createZip([{ name: '[Content_Types].xml', content: ct }, { name: '_rels/.rels', content: rl }, { name: 'word/document.xml', content: xml }]);
                const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
                a.download = fileTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '_' + new Date().toISOString().slice(0, 10) + '.docx';
                document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(a.href);
                showToastApp("DOCX Downloaded!");
            } catch (e) { console.error("DOCX Error:", e); showToastApp("DOCX Error"); }
        }

        function createZip(files) {
            const enc = new TextEncoder(); const parts = [], cd = []; let off = 0;
            files.forEach(f => {
                const content = enc.encode(f.content); const name = enc.encode(f.name);
                const dt = new Date();
                const time = ((dt.getHours() << 11) | (dt.getMinutes() << 5) | (dt.getSeconds() >> 1));
                const date = (((dt.getFullYear() - 1980) << 9) | ((dt.getMonth() + 1) << 5) | dt.getDate());
                const lh = new Uint8Array(30); const lhv = new DataView(lh.buffer);
                lhv.setUint32(0, 0x04034b50, true); lhv.setUint16(4, 20, true); lhv.setUint16(6, 0, true);
                lhv.setUint16(8, 0, true); lhv.setUint16(10, time, true); lhv.setUint16(12, date, true);
                lhv.setUint32(14, crc32(content), true); lhv.setUint32(18, content.length, true);
                lhv.setUint32(22, content.length, true); lhv.setUint16(26, name.length, true);
                parts.push(lh, name, content);
                const ch = new Uint8Array(46); const chv = new DataView(ch.buffer);
                chv.setUint32(0, 0x02014b50, true); chv.setUint16(4, 20, true); chv.setUint16(6, 20, true);
                chv.setUint16(8, 0, true); chv.setUint16(10, 0, true); chv.setUint16(12, time, true);
                chv.setUint16(14, date, true); chv.setUint32(16, crc32(content), true);
                chv.setUint32(20, content.length, true); chv.setUint32(24, content.length, true);
                chv.setUint16(28, name.length, true); chv.setUint16(30, 0, true);
                chv.setUint32(32, 0, true); chv.setUint32(42, off, true);
                cd.push(ch, name); off += 30 + name.length + content.length;
            });
            const cdOff = off; let cdSz = 0; cd.forEach(p => { parts.push(p); cdSz += p.length; });
            const eocd = new Uint8Array(22); const eocdv = new DataView(eocd.buffer);
            eocdv.setUint32(0, 0x06054b50, true); eocdv.setUint16(4, 0, true); eocdv.setUint16(6, 0, true);
            eocdv.setUint16(8, files.length, true); eocdv.setUint16(10, files.length, true);
            eocdv.setUint32(12, cdSz, true); eocdv.setUint32(16, cdOff, true); eocdv.setUint16(20, 0, true);
            parts.push(eocd);
            return new Blob(parts, { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
        }

        function crc32(data) {
            const table = new Uint32Array(256);
            for (let i = 0; i < 256; i++) { let c = i; for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); table[i] = c; }
            let crc = 0xFFFFFFFF; for (let i = 0; i < data.length; i++) crc = (crc >>> 8) ^ table[(crc ^ data[i]) & 0xFF];
            return (crc ^ 0xFFFFFFFF) >>> 0;
        }

        bindGlobalHandlers();
        bindAuthForm();
        restoreSession();
        // Start loading Firebase in parallel so login doesn't wait for IndexedDB backup restore.
        if (navigator.onLine) loadFirebase().catch(() => {});
        restoreLocalBackup().then(async () => {
            try {
                const lazyRec = await idbGet('__fh_lazy_sync_mode__');
                if (lazyRec === '1') fhLazyModeMemory = true;
            } catch (e) {}
            migrateLegacyLocalData();
            initFirebaseSync();
            if (!isLazyMode()) setTimeout(() => { if (typeof queueRosterMirrorSync === 'function') queueRosterMirrorSync(); }, 2500);
        });
        initApp();
    </script>

    <script>
    (() => {
      const settingsCard = document.getElementById('settings-install-card');
      const isInstalled = () =>
        typeof window.__fhIsAppInstalled === 'function'
          ? window.__fhIsAppInstalled()
          : (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);
      const isIOS = () =>
        /iphone|ipad|ipod/i.test(navigator.userAgent || '') && !window.MSStream;

      function updateInstallUI() {
        const installed = isInstalled();
        if (document.documentElement) {
          document.documentElement.classList.toggle('fh-installed', installed);
        }
        if (!settingsCard) return;
        settingsCard.classList.toggle('hidden', installed);
      }
      window.__fhUpdateInstallUI = updateInstallUI;

      function waitForInstallPrompt(timeoutMs) {
        if (window.__fhDeferredInstallPrompt) {
          return Promise.resolve(window.__fhDeferredInstallPrompt);
        }
        return new Promise((resolve) => {
          let done = false;
          const finish = (ev) => {
            if (done) return;
            done = true;
            clearTimeout(timer);
            resolve(ev || null);
          };
          const timer = setTimeout(() => finish(window.__fhDeferredInstallPrompt), timeoutMs);
          if (!Array.isArray(window.__fhInstallPromptWaiters)) {
            window.__fhInstallPromptWaiters = [];
          }
          window.__fhInstallPromptWaiters.push(finish);
        });
      }

      async function diagnoseInstallFallback() {
        if (window.self !== window.top) {
          return 'Open directly in Chrome (not preview) to install';
        }
        if (isIOS()) {
          return 'Safari Share → Add to Home Screen';
        }
        try {
          const manifestLink = document.querySelector('link[rel="manifest"]');
          if (!manifestLink || !manifestLink.href) {
            return 'Missing manifest link — upload updated index.html';
          }
          const res = await fetch(manifestLink.href, { cache: 'no-store' });
          if (!res.ok) {
            return 'Upload manifest.webmanifest (missing on server)';
          }
          await res.json();
        } catch (e) {
          return 'manifest.webmanifest is invalid or missing';
        }
        if ('serviceWorker' in navigator) {
          try {
            const reg = await navigator.serviceWorker.getRegistration('./');
            if (!reg) {
              return 'Upload sw.js and reload to install';
            }
          } catch (e) {}
        }
        return 'Use Chrome menu (⋮) → Install app';
      }

      window.fhTriggerInstall = async () => {
        if (isInstalled()) {
          updateInstallUI();
          return;
        }
        let promptEvent = window.__fhDeferredInstallPrompt;
        if (!promptEvent && !isIOS() && window.self === window.top) {
          promptEvent = await waitForInstallPrompt(1500);
        }
        if (promptEvent) {
          try {
            promptEvent.prompt();
            const choice = await promptEvent.userChoice;
            if (choice && choice.outcome === 'accepted') {
              try { localStorage.setItem(window.__fhInstalledKey, '1'); } catch (e) {}
            }
          } finally {
            window.__fhDeferredInstallPrompt = null;
            updateInstallUI();
          }
          return;
        }
        const msg = await diagnoseInstallFallback();
        if (typeof showToastApp === 'function') {
          showToastApp(msg);
        }
      };

      updateInstallUI();
    })();
    </script>
</body>
</html>
