/* Reset / base */
* { box-sizing: border-box; margin:0; padding:0; }
:root{
  --bg:#0b141a;
  --sidebar:#202c33;
  --panel:#111b21;
  --muted:#8696a0;
  --accent:#25d366;
  --chat-bubble-sent:#005c4b;
  --chat-bubble-recv:#202c33;
}
html,body{height:100%}
body{
  font-family: "Segoe UI", Roboto, Arial, sans-serif;
  background:#111;
  color:#e9edef;
  -webkit-font-smoothing:antialiased;
}

/* Layout */
.app{display:flex;height:100vh;width:100vw;}

/* ========== SIDEBAR ========== */
.sidebar{
  width:32%;
  max-width:420px;
  min-width:300px;
  background:var(--sidebar);
  display:flex;
  flex-direction:column;
  border-right:1px solid #2f3b43;
}

/* top header */
.sidebar-top{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:12px 14px;
  background:var(--panel);
  border-bottom:1px solid #2f3b43;
}
.logo-text{font-weight:700;font-size:18px;}
.right-icons{display:flex;gap:8px}
.icon-btn{
  background:transparent;border:none;color:var(--muted);font-size:16px;padding:6px;cursor:pointer;border-radius:6px}
.icon-btn:hover{background:#2a3942;color:#fff}

/* search */
.search-wrap{padding:12px 14px;background:var(--panel);border-bottom:1px solid #2f3b43}
.search{
  background:#202c33;border-radius:999px;padding:8px 12px;display:flex;align-items:center;gap:10px;
  color:var(--muted);
}
.search input{
  background:transparent;border:none;outline:none;color:#e9edef;width:100%;
}
/* filters */
.filters{display:flex;gap:10px;padding:10px 14px;border-bottom:1px solid #2f3b43}
.filter{background:#2a3942;border:none;color:var(--muted);padding:6px 12px;border-radius:20px;cursor:pointer}
.filter.active{background:var(--accent);color:#072e1d}

/* notification banner */
.notification-banner{
  margin:12px 14px;padding:12px;border-radius:8px;background:#1f2c33;color:var(--muted);display:flex;align-items:center;gap:10px;position:relative;
}
.notification-banner a{color:var(--accent);text-decoration:none}
.notification-banner .close-x{position:absolute;right:8px;top:6px;border:none;background:transparent;color:var(--muted);cursor:pointer}

/* chat list */
.chat-list{flex:1;overflow:auto;padding:8px 0}
.chat-item{display:flex;align-items:center;padding:12px 14px;gap:12px;border-bottom:1px solid #2f3b43;cursor:pointer}
.chat-item:hover{background:#2a3942}
.chat-item .avatar{width:44px;height:44px;border-radius:50%;object-fit:cover}
.info{flex:1;min-width:0;}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.name{font-weight:600}
.time{font-size:12px;color:var(--muted)}
.preview{font-size:13px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* placeholder when no real contacts copied */
.chat-placeholder{display:flex;gap:12px;padding:14px 18px;opacity:0.9}
.placeholder-
