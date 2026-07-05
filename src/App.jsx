import React, { useState, useRef, useCallback, useMemo, useEffect } from "react";
import {
  Square, Circle, Type, MousePointer2, Layers, Home, LayoutDashboard,
  User, Code2, Trash2, ChevronDown, Group, Copy, X, Sun, Moon, Plus,
  Image as ImageIcon, Box, RotateCw, ArrowUp, ArrowDown,
} from "lucide-react";

let uid = 100;
const newId = () => `n${uid++}`;

const FONT_DISPLAY = "'Space Grotesk', 'Segoe UI', sans-serif";
const FONT_BODY = "'Inter', 'Segoe UI', sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Fira Code', monospace";

const SAMPLE_PROJECTS = [
  { id: "p1", name: "Marigold Landing Page", updated: "2h ago", thumb: "#E8A33D" },
  { id: "p2", name: "Nimbus Mobile App", updated: "Yesterday", thumb: "#5B5FEF" },
  { id: "p3", name: "Kite Dashboard UI Kit", updated: "3 days ago", thumb: "#2FA88A" },
  { id: "p4", name: "Ferro Brand System", updated: "1 week ago", thumb: "#D9564C" },
];

function makeInitialElements() {
  const frameId = newId();
  return [
    { id: frameId, type: "frame", name: "Frame", x: 60, y: 60, w: 420, h: 280, fill: "#FFFFFF", parentId: null, rotation: 0, opacity: 1 },
    { id: newId(), type: "rect", name: "Rectangle", x: 90, y: 100, w: 160, h: 90, fill: "#5B5FEF", radius: 12, parentId: frameId, rotation: 0, opacity: 1 },
    { id: newId(), type: "circle", name: "Ellipse", x: 300, y: 110, w: 70, h: 70, fill: "#E8A33D", parentId: frameId, rotation: 0, opacity: 1 },
    { id: newId(), type: "text", name: "Headline", x: 90, y: 210, w: 220, h: 32, text: "Design, meet code", fill: "#15161A", fontSize: 18, parentId: frameId, rotation: 0, opacity: 1 },
  ];
}

// ================= Code generators =================
function toCSS(el) {
  const radius = el.radius ? `border-radius:${el.radius}px;` : el.type === "circle" ? "border-radius:50%;" : "";
  const rotate = el.rotation ? `transform:rotate(${el.rotation}deg);` : "";
  const opacity = el.opacity != null && el.opacity !== 1 ? `opacity:${el.opacity};` : "";
  const bg = el.type === "image" ? `background-image:url(${el.src});background-size:cover;background-position:center;` : `background:${el.fill};`;
  return `position:absolute;left:${el.x}px;top:${el.y}px;width:${el.w}px;height:${el.h}px;${bg}${radius}${rotate}${opacity}`;
}

function genCube3DHtml(el) {
  const { w, h, depth = 80, fill, rotateX = -20, rotateY = 30 } = el;
  return `<div style="position:absolute;left:${el.x}px;top:${el.y}px;width:${w}px;height:${h}px;perspective:800px;">
  <div style="width:100%;height:100%;position:relative;transform-style:preserve-3d;transform:rotateX(${rotateX}deg) rotateY(${rotateY}deg);">
    <div style="position:absolute;width:${w}px;height:${h}px;background:${fill};opacity:.95;transform:translateZ(${depth / 2}px);"></div>
    <div style="position:absolute;width:${w}px;height:${h}px;background:${fill};opacity:.7;transform:rotateY(180deg) translateZ(${depth / 2}px);"></div>
    <div style="position:absolute;width:${depth}px;height:${h}px;background:${fill};opacity:.55;left:${(w - depth) / 2}px;transform:rotateY(90deg) translateZ(${w / 2}px);"></div>
    <div style="position:absolute;width:${depth}px;height:${h}px;background:${fill};opacity:.55;left:${(w - depth) / 2}px;transform:rotateY(-90deg) translateZ(${w / 2}px);"></div>
    <div style="position:absolute;width:${w}px;height:${depth}px;background:${fill};opacity:.8;top:${(h - depth) / 2}px;transform:rotateX(90deg) translateZ(${h / 2}px);"></div>
    <div style="position:absolute;width:${w}px;height:${depth}px;background:${fill};opacity:.4;top:${(h - depth) / 2}px;transform:rotateX(-90deg) translateZ(${h / 2}px);"></div>
  </div>
</div>`;
}

function genHTML(elements) {
  const roots = elements.filter(e => !e.parentId);
  const render = (el, depth) => {
    const pad = "  ".repeat(depth);
    const children = elements.filter(c => c.parentId === el.id);
    if (el.type === "cube") return genCube3DHtml(el).split("\n").map(l => pad + l).join("\n");
    const style = toCSS(el);
    if (el.type === "text") {
      return `${pad}<div class="node" style="${style}font:${el.fontSize}px ${FONT_BODY};color:${el.fill};background:none;">${el.text}</div>`;
    }
    if (el.type === "image") {
      return `${pad}<div class="node" style="${style}"></div>`;
    }
    const inner = children.map(c => render(c, depth + 1)).join("\n");
    return `${pad}<div class="node" style="${style}">\n${inner}${inner ? "\n" + pad : ""}</div>`;
  };
  const body = roots.map(r => render(r, 1)).join("\n");
  return `<!DOCTYPE html>\n<html>\n<head>\n<meta charset="UTF-8">\n<style>\n  body{margin:0;font-family:sans-serif;background:#fafafa;}\n  .node{box-sizing:border-box;}\n</style>\n</head>\n<body>\n<div style="position:relative;">\n${body}\n</div>\n</body>\n</html>`;
}

function genReact(elements) {
  const roots = elements.filter(e => !e.parentId);
  const render = (el, depth) => {
    const pad = "  ".repeat(depth);
    const children = elements.filter(c => c.parentId === el.id);
    const rotate = el.rotation ? `,transform:'rotate(${el.rotation}deg)'` : "";
    const opacity = el.opacity != null && el.opacity !== 1 ? `,opacity:${el.opacity}` : "";
    if (el.type === "cube") {
      return `${pad}{/* 3D module: render with a CSS cube, see genCube3DHtml equivalent */}\n${pad}<div style={{position:'absolute',left:${el.x},top:${el.y},width:${el.w},height:${el.h},perspective:800}}>\n${pad}  <div style={{width:'100%',height:'100%',position:'relative',transformStyle:'preserve-3d',transform:'rotateX(${el.rotateX || -20}deg) rotateY(${el.rotateY || 30}deg)'}}>\n${pad}    <div style={{position:'absolute',width:${el.w},height:${el.h},background:'${el.fill}',transform:'translateZ(${(el.depth || 80) / 2}px)'}} />\n${pad}  </div>\n${pad}</div>`;
    }
    const style = el.type === "image"
      ? `{{position:'absolute',left:${el.x},top:${el.y},width:${el.w},height:${el.h},backgroundImage:'url(${el.src})',backgroundSize:'cover'${rotate}${opacity}}}`
      : `{{position:'absolute',left:${el.x},top:${el.y},width:${el.w},height:${el.h},background:'${el.fill}'${el.radius ? `,borderRadius:${el.radius}` : el.type === "circle" ? ",borderRadius:'50%'" : ""}${el.type === "text" ? `,font:'${el.fontSize}px sans-serif',color:'${el.fill}',background:'none'` : ""}${rotate}${opacity}}}`;
    if (el.type === "text") {
      return `${pad}<div style=${style}>${el.text}</div>`;
    }
    if (el.type === "image") {
      return `${pad}<div style=${style} />`;
    }
    const inner = children.map(c => render(c, depth + 1)).join("\n");
    return `${pad}<div style=${style}>\n${inner}${inner ? "\n" + pad : ""}</div>`;
  };
  const body = roots.map(r => render(r, 2)).join("\n");
  return `export default function Design() {\n  return (\n    <div style={{position:'relative'}}>\n${body}\n    </div>\n  );\n}`;
}

function genSwiftUI(elements) {
  const roots = elements.filter(e => !e.parentId);
  const hexToUIColor = (hex) => `Color(hex: "${hex}")`;
  const render = (el, depth) => {
    const pad = "    ".repeat(depth);
    const children = elements.filter(c => c.parentId === el.id);
    const rotate = el.rotation ? `\n${pad}    .rotationEffect(.degrees(${el.rotation}))` : "";
    const opacity = el.opacity != null && el.opacity !== 1 ? `\n${pad}    .opacity(${el.opacity})` : "";
    if (el.type === "text") {
      return `${pad}Text("${el.text}")\n${pad}    .font(.system(size: ${el.fontSize}))\n${pad}    .foregroundColor(${hexToUIColor(el.fill)})\n${pad}    .frame(width: ${el.w}, height: ${el.h}, alignment: .topLeading)\n${pad}    .offset(x: ${el.x}, y: ${el.y})${rotate}${opacity}`;
    }
    if (el.type === "image") {
      return `${pad}Image("placeholder") // replace with your asset for ${el.name}\n${pad}    .resizable()\n${pad}    .frame(width: ${el.w}, height: ${el.h})\n${pad}    .offset(x: ${el.x}, y: ${el.y})${rotate}${opacity}`;
    }
    if (el.type === "cube") {
      return `${pad}// 3D module "${el.name}" — SwiftUI has no native cube primitive.\n${pad}// Use RealityKit/SceneKit for true 3D, or approximate with a rotated RoundedRectangle:\n${pad}RoundedRectangle(cornerRadius: 8)\n${pad}    .fill(${hexToUIColor(el.fill)})\n${pad}    .frame(width: ${el.w}, height: ${el.h})\n${pad}    .rotation3DEffect(.degrees(${el.rotateY || 30}), axis: (x: 0, y: 1, z: 0))\n${pad}    .offset(x: ${el.x}, y: ${el.y})`;
    }
    const shape = el.type === "circle" ? "Circle()" : `RoundedRectangle(cornerRadius: ${el.radius || 0})`;
    const inner = children.map(c => render(c, depth + 1)).join("\n");
    return `${pad}ZStack {\n${pad}    ${shape}\n${pad}        .fill(${hexToUIColor(el.fill)})\n${pad}        .frame(width: ${el.w}, height: ${el.h})\n${inner ? inner + "\n" : ""}${pad}}\n${pad}.offset(x: ${el.x}, y: ${el.y})${rotate}${opacity}`;
  };
  const body = roots.map(r => render(r, 2)).join("\n");
  return `import SwiftUI\n\nstruct DesignView: View {\n    var body: some View {\n        ZStack(alignment: .topLeading) {\n${body}\n        }\n    }\n}`;
}

function genFlutter(elements) {
  const roots = elements.filter(e => !e.parentId);
  const wrapRotateOpacity = (el, widget) => {
    let out = widget;
    if (el.opacity != null && el.opacity !== 1) out = `Opacity(opacity: ${el.opacity}, child: ${out})`;
    if (el.rotation) out = `Transform.rotate(angle: ${(el.rotation * Math.PI / 180).toFixed(3)}, child: ${out})`;
    return out;
  };
  const render = (el) => {
    const children = elements.filter(c => c.parentId === el.id);
    if (el.type === "text") {
      const w = wrapRotateOpacity(el, `Text('${el.text}', style: TextStyle(fontSize: ${el.fontSize}, color: Color(0xFF${el.fill.replace("#", "")})))`);
      return `Positioned(left: ${el.x}, top: ${el.y}, width: ${el.w}, height: ${el.h}, child: ${w})`;
    }
    if (el.type === "image") {
      const w = wrapRotateOpacity(el, `Image.network('${el.src && el.src.startsWith("data:") ? "REPLACE_WITH_ASSET_PATH" : el.src}', width: ${el.w}, height: ${el.h}, fit: BoxFit.cover)`);
      return `Positioned(left: ${el.x}, top: ${el.y}, child: ${w})`;
    }
    if (el.type === "cube") {
      return `Positioned(\n    left: ${el.x}, top: ${el.y},\n    // 3D module "${el.name}" — approximate with the "matrix4" package or Flutter's Transform for a pseudo-3D card:\n    child: Transform(\n      transform: Matrix4.identity()..setEntry(3, 2, 0.001)..rotateY(${((el.rotateY || 30) * Math.PI / 180).toFixed(3)}),\n      child: Container(width: ${el.w}, height: ${el.h}, color: Color(0xFF${el.fill.replace("#", "")})),\n    ),\n  )`;
    }
    const radius = el.radius ? `borderRadius: BorderRadius.circular(${el.radius}),` : el.type === "circle" ? "shape: BoxShape.circle," : "";
    const kids = children.map(render).join(",\n      ");
    const container = `Container(\n      width: ${el.w}, height: ${el.h},\n      decoration: BoxDecoration(color: Color(0xFF${el.fill.replace("#", "")}), ${radius}),\n      child: Stack(children: [\n      ${kids}\n      ]),\n    )`;
    return `Positioned(\n    left: ${el.x}, top: ${el.y},\n    child: ${wrapRotateOpacity(el, container)},\n  )`;
  };
  const body = roots.map(render).join(",\n  ");
  return `Stack(\n  children: [\n  ${body}\n  ],\n)`;
}

const LANGUAGES = [
  { id: "html", label: "HTML / CSS", gen: genHTML },
  { id: "react", label: "React (JSX)", gen: genReact },
  { id: "swift", label: "SwiftUI", gen: genSwiftUI },
  { id: "flutter", label: "Flutter", gen: genFlutter },
];

// ================= Small UI atoms =================
function NavButton({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 10, width: "100%",
        padding: "9px 12px", borderRadius: 8, border: "none", cursor: "pointer",
        background: active ? "var(--bg-active)" : "transparent",
        color: active ? "var(--accent)" : "var(--text-secondary)",
        fontFamily: FONT_BODY, fontSize: 13.5, fontWeight: active ? 600 : 500,
        textAlign: "left", transition: "background .15s",
      }}
    >
      <Icon size={16} strokeWidth={2} />
      {label}
    </button>
  );
}

// ================= App =================
export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("kestrel-theme") || "light");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("kestrel-theme", theme);
  }, [theme]);

  const [page, setPage] = useState("home");
  const [projects, setProjects] = useState(SAMPLE_PROJECTS);
  const [openProject, setOpenProject] = useState(null);

  const goEditor = (proj) => { setOpenProject(proj); setPage("editor"); };
  const newProject = () => {
    const p = { id: newId(), name: "Untitled", updated: "Just now", thumb: "#5B5FEF" };
    setProjects([p, ...projects]);
    goEditor(p);
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100%", background: "var(--bg-app)", fontFamily: FONT_BODY, overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: 210, background: "var(--bg-surface)", borderRight: "1px solid var(--border)", padding: "18px 12px", display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 8px 18px" }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "linear-gradient(135deg,#5B5FEF,#E8A33D)" }} />
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 15.5, color: "var(--text-primary)" }}>Kestrel</span>
        </div>
        <NavButton icon={Home} label="Home" active={page === "home"} onClick={() => setPage("home")} />
        <NavButton icon={LayoutDashboard} label="Dashboard" active={page === "dashboard"} onClick={() => setPage("dashboard")} />
        <NavButton icon={User} label="Profile" active={page === "profile"} onClick={() => setPage("profile")} />
        <div style={{ height: 1, background: "var(--border-soft)", margin: "8px 0" }} />
        <button
          onClick={newProject}
          style={{
            display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", borderRadius: 8,
            border: "1px dashed var(--border)", background: "transparent", cursor: "pointer",
            color: "var(--text-secondary)", fontSize: 13, fontWeight: 500,
          }}
        >
          <Plus size={15} /> New design
        </button>
        <div style={{ flex: 1 }} />
        <button
          onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
          style={{
            display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", borderRadius: 8,
            border: "1px solid var(--border)", background: "var(--bg-app)", cursor: "pointer",
            color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, marginBottom: 10,
          }}
        >
          {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
        <div style={{ fontSize: 11, color: "var(--text-muted)", padding: "0 8px" }}>No account needed — everything lives in this session.</div>
      </div>

      {/* Page content */}
      <div style={{ flex: 1, minWidth: 0, height: "100%" }}>
        {page === "home" && <HomePage onOpenDashboard={() => setPage("dashboard")} onNew={newProject} />}
        {page === "dashboard" && <DashboardPage projects={projects} onOpen={goEditor} onNew={newProject} onDelete={(id) => setProjects(projects.filter(p => p.id !== id))} />}
        {page === "profile" && <ProfilePage />}
        {page === "editor" && <EditorPage project={openProject} onBack={() => setPage("dashboard")} />}
      </div>
    </div>
  );
}

// ================= Home =================
function HomePage({ onOpenDashboard, onNew }) {
  return (
    <div style={{ height: "100%", overflow: "auto", padding: "64px 56px" }}>
      <div style={{ maxWidth: 720 }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, color: "var(--accent)", textTransform: "uppercase", marginBottom: 14 }}>No sign-in required</div>
        <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 44, lineHeight: 1.08, color: "var(--text-primary)", margin: 0, fontWeight: 700 }}>
          A canvas for interfaces, and a shortcut straight to code.
        </h1>
        <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.6, marginTop: 18, maxWidth: 560 }}>
          Draw frames, nest layers, resize with precision, then export what you built as HTML, React, SwiftUI, or Flutter — all in the browser, nothing saved to a server.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 30 }}>
          <button onClick={onNew} style={{ padding: "12px 22px", borderRadius: 10, border: "none", background: "var(--dark-btn-bg)", color: "var(--dark-btn-text)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
            Start a new design
          </button>
          <button onClick={onOpenDashboard} style={{ padding: "12px 22px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--bg-surface)", color: "var(--text-primary)", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
            View my projects
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 56 }}>
          {[
            { icon: Layers, title: "Nest anything", body: "Drop one layer onto another to make it a child, instantly." },
            { icon: MousePointer2, title: "Resize precisely", body: "Drag any of eight handles to reshape a container." },
            { icon: Code2, title: "Ship real code", body: "Pick a language and get a working export of your canvas." },
          ].map((f, i) => (
            <div key={i} style={{ padding: 20, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border)" }}>
              <f.icon size={18} color="var(--accent)" />
              <div style={{ fontWeight: 600, fontSize: 14.5, marginTop: 12, color: "var(--text-primary)" }}>{f.title}</div>
              <div style={{ fontSize: 13, color: "var(--text-faint)", marginTop: 6, lineHeight: 1.5 }}>{f.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= Dashboard =================
function DashboardPage({ projects, onOpen, onNew, onDelete }) {
  return (
    <div style={{ height: "100%", overflow: "auto", padding: "40px 48px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 26, margin: 0, color: "var(--text-primary)" }}>Your projects</h2>
          <div style={{ fontSize: 13, color: "var(--text-faint)", marginTop: 4 }}>{projects.length} designs in this session</div>
        </div>
        <button onClick={onNew} style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 16px", borderRadius: 9, border: "none", background: "var(--accent)", color: "#fff", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>
          <Plus size={15} /> New design
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))", gap: 18 }}>
        {projects.map(p => (
          <div key={p.id} style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden", cursor: "pointer" }} onClick={() => onOpen(p)}>
            <div style={{ height: 120, background: `linear-gradient(135deg, ${p.thumb}22, ${p.thumb}66)`, position: "relative" }}>
              <div style={{ position: "absolute", inset: 16, background: "var(--bg-surface)", borderRadius: 8, opacity: 0.9 }} />
            </div>
            <div style={{ padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>Edited {p.updated}</div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); onDelete(p.id); }} style={{ border: "none", background: "none", cursor: "pointer", color: "var(--text-muted)", padding: 4 }}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ================= Profile =================
function ProfilePage() {
  const [name, setName] = useState("Guest Designer");
  return (
    <div style={{ height: "100%", overflow: "auto", padding: "48px 56px" }}>
      <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 24, color: "var(--text-primary)", marginTop: 0 }}>Profile</h2>
      <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 20 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#5B5FEF,#E8A33D)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 26 }}>
          {name.charAt(0)}
        </div>
        <div>
          <input value={name} onChange={e => setName(e.target.value)} style={{ fontSize: 18, fontWeight: 600, border: "none", borderBottom: "1px solid var(--border)", padding: "4px 0", outline: "none", background: "transparent", fontFamily: FONT_BODY, color: "var(--text-primary)" }} />
          <div style={{ fontSize: 12.5, color: "var(--text-muted)", marginTop: 4 }}>Local session — nothing is sent to a server, no login needed.</div>
        </div>
      </div>
      <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, maxWidth: 560 }}>
        {[["Designs this session", "4"], ["Exports generated", "0"], ["Elements placed", "12"]].map(([label, val]) => (
          <div key={label} style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>{val}</div>
            <div style={{ fontSize: 12, color: "var(--text-faint)", marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ================= Editor =================
const HANDLES = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];

function EditorPage({ project, onBack }) {
  const [elements, setElements] = useState(makeInitialElements);
  const [selectedId, setSelectedId] = useState(null);
  const [tool, setTool] = useState("select");
  const [showExport, setShowExport] = useState(false);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const drag = useRef(null);

  const selected = elements.find(e => e.id === selectedId) || null;

  const updateEl = (id, patch) => setElements(els => els.map(e => e.id === id ? { ...e, ...patch } : e));

  const handleCanvasClick = (e) => {
    if (tool === "select" || tool === "image") return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const id = newId();
    const base = { id, x: x - 50, y: y - 30, w: 100, h: 60, parentId: null, rotation: 0, opacity: 1 };
    let el;
    if (tool === "rect") el = { ...base, type: "rect", name: "Rectangle", fill: "#5B5FEF", radius: 8 };
    if (tool === "circle") el = { ...base, type: "circle", name: "Ellipse", w: 70, h: 70, fill: "#E8A33D" };
    if (tool === "text") el = { ...base, type: "text", name: "Text", w: 140, h: 26, fill: "#15161A", fontSize: 16, text: "Text" };
    if (tool === "cube") el = { ...base, type: "cube", name: "3D Box", w: 140, h: 100, depth: 70, fill: "#5B5FEF", rotateX: -20, rotateY: 30 };
    setElements(els => [...els, el]);
    setSelectedId(id);
    setTool("select");
  };

  const openImagePicker = () => fileInputRef.current && fileInputRef.current.click();

  const onImageChosen = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const id = newId();
      const el = { id, type: "image", name: file.name.replace(/\.[^.]+$/, ""), x: 140, y: 140, w: 220, h: 160, src: reader.result, parentId: null, rotation: 0, opacity: 1 };
      setElements(els => [...els, el]);
      setSelectedId(id);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const bringToFront = (id) => setElements(els => { const i = els.findIndex(e => e.id === id); if (i < 0) return els; const copy = [...els]; const [el] = copy.splice(i, 1); copy.push(el); return copy; });
  const sendToBack = (id) => setElements(els => { const i = els.findIndex(e => e.id === id); if (i < 0) return els; const copy = [...els]; const [el] = copy.splice(i, 1); copy.unshift(el); return copy; });

  const startDrag = (e, el) => {
    e.stopPropagation();
    if (tool !== "select") return;
    setSelectedId(el.id);
    drag.current = { mode: "move", id: el.id, startX: e.clientX, startY: e.clientY, origX: el.x, origY: el.y };
    window.addEventListener("mousemove", onDragMove);
    window.addEventListener("mouseup", endDrag);
  };

  const startResize = (e, el, handle) => {
    e.stopPropagation();
    setSelectedId(el.id);
    drag.current = { mode: "resize", id: el.id, handle, startX: e.clientX, startY: e.clientY, orig: { ...el } };
    window.addEventListener("mousemove", onDragMove);
    window.addEventListener("mouseup", endDrag);
  };

  const startRotate = (e, el) => {
    e.stopPropagation();
    setSelectedId(el.id);
    const rect = canvasRef.current.getBoundingClientRect();
    const cx = rect.left + el.x + el.w / 2, cy = rect.top + el.y + el.h / 2;
    drag.current = { mode: "rotate", id: el.id, cx, cy, startRotation: el.rotation || 0 };
    window.addEventListener("mousemove", onDragMove);
    window.addEventListener("mouseup", endDrag);
  };

  const onDragMove = useCallback((e) => {
    const d = drag.current;
    if (!d) return;
    if (d.mode === "move") {
      const dx = e.clientX - d.startX, dy = e.clientY - d.startY;
      updateEl(d.id, { x: d.origX + dx, y: d.origY + dy });
    } else if (d.mode === "rotate") {
      const angle = Math.atan2(e.clientY - d.cy, e.clientX - d.cx) * (180 / Math.PI) + 90;
      updateEl(d.id, { rotation: Math.round(angle) });
    } else {
      const dx = e.clientX - d.startX, dy = e.clientY - d.startY;
      const o = d.orig;
      let { x, y, w, h } = o;
      if (d.handle.includes("e")) w = Math.max(20, o.w + dx);
      if (d.handle.includes("s")) h = Math.max(20, o.h + dy);
      if (d.handle.includes("w")) { w = Math.max(20, o.w - dx); x = o.x + dx; }
      if (d.handle.includes("n")) { h = Math.max(20, o.h - dy); y = o.y + dy; }
      updateEl(d.id, { x, y, w, h });
    }
  }, []);

  const endDrag = useCallback(() => {
    drag.current = null;
    window.removeEventListener("mousemove", onDragMove);
    window.removeEventListener("mouseup", endDrag);
  }, [onDragMove]);

  const reparent = (childId, parentId) => {
    if (childId === parentId) return;
    let p = parentId;
    while (p) {
      if (p === childId) return;
      p = elements.find(e => e.id === p)?.parentId;
    }
    updateEl(childId, { parentId });
  };

  const removeEl = (id) => {
    const idsToRemove = new Set([id]);
    let changed = true;
    while (changed) {
      changed = false;
      elements.forEach(e => { if (e.parentId && idsToRemove.has(e.parentId) && !idsToRemove.has(e.id)) { idsToRemove.add(e.id); changed = true; } });
    }
    setElements(els => els.filter(e => !idsToRemove.has(e.id)));
    if (idsToRemove.has(selectedId)) setSelectedId(null);
  };

  const duplicateEl = (id) => {
    const el = elements.find(e => e.id === id);
    if (!el) return;
    const copy = { ...el, id: newId(), x: el.x + 16, y: el.y + 16, name: el.name + " copy" };
    setElements([...elements, copy]);
    setSelectedId(copy.id);
  };

  const groupIntoFrame = () => {
    if (!selected) return;
    const frameId = newId();
    const frame = { id: frameId, type: "frame", name: "Group", x: selected.x - 10, y: selected.y - 10, w: selected.w + 20, h: selected.h + 20, fill: "#FFFFFF00", parentId: selected.parentId };
    updateEl(selected.id, { parentId: frameId });
    setElements(els => [...els, frame]);
  };

  const roots = elements.filter(e => !e.parentId);
  const childrenOf = (id) => elements.filter(e => e.parentId === id);

  const renderNode = (el) => {
    const kids = childrenOf(el.id);
    const isSelected = el.id === selectedId;

    if (el.type === "cube") {
      const { w, h, depth = 70, fill, rotateX = -20, rotateY = 30 } = el;
      return (
        <div key={el.id} onMouseDown={(e) => startDrag(e, el)} style={{ position: "absolute", left: el.x, top: el.y, width: w, height: h, perspective: 800, opacity: el.opacity, cursor: "move", outline: isSelected ? "2px solid var(--accent)" : "none" }}>
          <div style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d", transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` }}>
            <div style={{ position: "absolute", width: w, height: h, background: fill, opacity: 0.95, transform: `translateZ(${depth / 2}px)` }} />
            <div style={{ position: "absolute", width: w, height: h, background: fill, opacity: 0.7, transform: `rotateY(180deg) translateZ(${depth / 2}px)` }} />
            <div style={{ position: "absolute", width: depth, height: h, background: fill, opacity: 0.55, left: (w - depth) / 2, transform: `rotateY(90deg) translateZ(${w / 2}px)` }} />
            <div style={{ position: "absolute", width: depth, height: h, background: fill, opacity: 0.55, left: (w - depth) / 2, transform: `rotateY(-90deg) translateZ(${w / 2}px)` }} />
            <div style={{ position: "absolute", width: w, height: depth, background: fill, opacity: 0.8, top: (h - depth) / 2, transform: `rotateX(90deg) translateZ(${h / 2}px)` }} />
            <div style={{ position: "absolute", width: w, height: depth, background: fill, opacity: 0.4, top: (h - depth) / 2, transform: `rotateX(-90deg) translateZ(${h / 2}px)` }} />
          </div>
          {isSelected && HANDLES.map(h => (
            <div key={h} onMouseDown={(e) => startResize(e, el, h)} style={handleStyle(h)} />
          ))}
        </div>
      );
    }

    const common = {
      key: el.id,
      onMouseDown: (e) => startDrag(e, el),
      style: {
        position: "absolute", left: el.x, top: el.y, width: el.w, height: el.h,
        background: el.type === "image" ? `url(${el.src}) center/cover no-repeat` : el.type === "frame" ? (el.fill === "#FFFFFF00" ? "transparent" : el.fill) : el.fill,
        borderRadius: el.type === "circle" ? "50%" : el.radius || 0,
        border: el.type === "frame" ? "1.5px dashed var(--text-muted)" : isSelected ? "2px solid var(--accent)" : "1px solid transparent",
        display: "flex", alignItems: el.type === "text" ? "flex-start" : "center", justifyContent: "flex-start",
        fontSize: el.fontSize, color: el.type === "text" ? el.fill : undefined,
        cursor: "move", boxShadow: isSelected ? "0 0 0 1px var(--accent)" : "none",
        userSelect: "none", fontFamily: FONT_BODY,
        transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
        opacity: el.opacity != null ? el.opacity : 1,
      },
    };
    return (
      <div {...common}>
        {el.type === "text" ? el.text : null}
        {kids.map(renderNode)}
        {isSelected && HANDLES.map(h => (
          <div key={h} onMouseDown={(e) => startResize(e, el, h)} style={handleStyle(h)} />
        ))}
        {isSelected && (
          <div
            onMouseDown={(e) => startRotate(e, el)}
            title="Drag to rotate"
            style={{ position: "absolute", top: -26, left: "50%", transform: "translateX(-50%)", width: 14, height: 14, borderRadius: "50%", background: "var(--bg-surface)", border: "1.5px solid var(--accent)", cursor: "grab", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 6 }}
          >
            <RotateCw size={9} color="var(--accent)" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ height: 52, display: "flex", alignItems: "center", padding: "0 16px", borderBottom: "1px solid var(--border)", background: "var(--bg-surface)", gap: 10, flexShrink: 0 }}>
        <button onClick={onBack} style={{ border: "none", background: "none", cursor: "pointer", color: "var(--text-secondary)", fontSize: 13, fontWeight: 600 }}>← Projects</button>
        <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>{project?.name || "Untitled"}</div>
        <div style={{ flex: 1 }} />
        <ToolButton icon={MousePointer2} active={tool === "select"} onClick={() => setTool("select")} title="Select" />
        <ToolButton icon={Square} active={tool === "rect"} onClick={() => setTool("rect")} title="Rectangle" />
        <ToolButton icon={Circle} active={tool === "circle"} onClick={() => setTool("circle")} title="Ellipse" />
        <ToolButton icon={Type} active={tool === "text"} onClick={() => setTool("text")} title="Text" />
        <ToolButton icon={Box} active={tool === "cube"} onClick={() => setTool("cube")} title="3D box" />
        <ToolButton icon={ImageIcon} active={false} onClick={openImagePicker} title="Insert image" />
        <input ref={fileInputRef} type="file" accept="image/*" onChange={onImageChosen} style={{ display: "none" }} />
        <div style={{ width: 1, height: 22, background: "var(--border)", margin: "0 4px" }} />
        <button onClick={() => setShowExport(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: "none", background: "var(--dark-btn-bg)", color: "var(--dark-btn-text)", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
          <Code2 size={14} /> Get code
        </button>
      </div>

      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 220, borderRight: "1px solid var(--border)", background: "var(--bg-surface)", padding: 14, overflow: "auto", flexShrink: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.5, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 10 }}>Layers</div>
          <LayerTree nodes={roots} childrenOf={childrenOf} selectedId={selectedId} setSelectedId={setSelectedId} reparent={reparent} depth={0} />
        </div>

        <div style={{ flex: 1, overflow: "auto", background: "var(--bg-canvas)", position: "relative" }}>
          <div
            ref={canvasRef}
            onMouseDown={(e) => { if (e.target === canvasRef.current) setSelectedId(null); }}
            onClick={handleCanvasClick}
            style={{ position: "relative", width: 1400, height: 1000, backgroundImage: "radial-gradient(var(--bg-canvas-dot) 1px, transparent 1px)", backgroundSize: "20px 20px", cursor: tool !== "select" ? "crosshair" : "default" }}
          >
            {roots.map(renderNode)}
          </div>
        </div>

        <div style={{ width: 240, borderLeft: "1px solid var(--border)", background: "var(--bg-surface)", padding: 16, overflow: "auto", flexShrink: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.5, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 10 }}>Inspector</div>
          {!selected && <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Select a layer to edit its properties.</div>}
          {selected && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Field label="Name">
                <input value={selected.name} onChange={e => updateEl(selected.id, { name: e.target.value })} style={inputStyle} />
              </Field>
              {selected.type === "text" && (
                <Field label="Text"><input value={selected.text} onChange={e => updateEl(selected.id, { text: e.target.value })} style={inputStyle} /></Field>
              )}
              <div style={{ display: "flex", gap: 8 }}>
                <Field label="X"><input type="number" value={Math.round(selected.x)} onChange={e => updateEl(selected.id, { x: +e.target.value })} style={inputStyle} /></Field>
                <Field label="Y"><input type="number" value={Math.round(selected.y)} onChange={e => updateEl(selected.id, { y: +e.target.value })} style={inputStyle} /></Field>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Field label="W"><input type="number" value={Math.round(selected.w)} onChange={e => updateEl(selected.id, { w: +e.target.value })} style={inputStyle} /></Field>
                <Field label="H"><input type="number" value={Math.round(selected.h)} onChange={e => updateEl(selected.id, { h: +e.target.value })} style={inputStyle} /></Field>
              </div>
              {selected.type !== "frame" && selected.type !== "image" && (
                <Field label="Fill">
                  <input type="color" value={selected.fill} onChange={e => updateEl(selected.id, { fill: e.target.value })} style={{ ...inputStyle, padding: 2, height: 34 }} />
                </Field>
              )}
              {selected.type === "rect" && (
                <Field label="Corner radius"><input type="number" value={selected.radius || 0} onChange={e => updateEl(selected.id, { radius: +e.target.value })} style={inputStyle} /></Field>
              )}
              {selected.type === "cube" && (
                <>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Field label="Rotate X"><input type="range" min="-90" max="90" value={selected.rotateX || 0} onChange={e => updateEl(selected.id, { rotateX: +e.target.value })} style={{ width: "100%" }} /></Field>
                    <Field label="Rotate Y"><input type="range" min="-90" max="90" value={selected.rotateY || 0} onChange={e => updateEl(selected.id, { rotateY: +e.target.value })} style={{ width: "100%" }} /></Field>
                  </div>
                  <Field label="Depth"><input type="number" value={selected.depth || 70} onChange={e => updateEl(selected.id, { depth: +e.target.value })} style={inputStyle} /></Field>
                </>
              )}
              {selected.type !== "cube" && (
                <Field label={`Rotation (${Math.round(selected.rotation || 0)}°)`}>
                  <input type="range" min="-180" max="180" value={selected.rotation || 0} onChange={e => updateEl(selected.id, { rotation: +e.target.value })} style={{ width: "100%" }} />
                </Field>
              )}
              <Field label={`Opacity (${Math.round((selected.opacity ?? 1) * 100)}%)`}>
                <input type="range" min="0" max="1" step="0.01" value={selected.opacity ?? 1} onChange={e => updateEl(selected.id, { opacity: +e.target.value })} style={{ width: "100%" }} />
              </Field>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => bringToFront(selected.id)} style={{ ...actionBtnStyle, flex: 1 }}><ArrowUp size={14} /> Front</button>
                <button onClick={() => sendToBack(selected.id)} style={{ ...actionBtnStyle, flex: 1 }}><ArrowDown size={14} /> Back</button>
              </div>
              <div style={{ height: 1, background: "var(--border-soft)", margin: "4px 0" }} />
              <button onClick={groupIntoFrame} style={actionBtnStyle}><Group size={14} /> Wrap in frame</button>
              <button onClick={() => duplicateEl(selected.id)} style={actionBtnStyle}><Copy size={14} /> Duplicate</button>
              <button onClick={() => removeEl(selected.id)} style={{ ...actionBtnStyle, color: "var(--danger)" }}><Trash2 size={14} /> Delete</button>
            </div>
          )}
        </div>
      </div>

      {showExport && <ExportModal elements={elements} onClose={() => setShowExport(false)} />}
    </div>
  );
}

function handleStyle(h) {
  const pos = {};
  if (h.includes("n")) pos.top = -5; if (h.includes("s")) pos.bottom = -5;
  if (h.includes("w")) pos.left = -5; if (h.includes("e")) pos.right = -5;
  if (h === "n" || h === "s") pos.left = "50%";
  if (h === "e" || h === "w") pos.top = "50%";
  const cursor = { nw: "nwse-resize", se: "nwse-resize", ne: "nesw-resize", sw: "nesw-resize", n: "ns-resize", s: "ns-resize", e: "ew-resize", w: "ew-resize" }[h];
  return { position: "absolute", ...pos, width: 9, height: 9, background: "var(--bg-surface)", border: "1.5px solid var(--accent)", borderRadius: 2, cursor, transform: (h === "n" || h === "s" || h === "e" || h === "w") ? "translate(-50%,-50%)" : "translate(0,0)", zIndex: 5 };
}

function ToolButton({ icon: Icon, active, onClick, title }) {
  return (
    <button onClick={onClick} title={title} style={{
      width: 32, height: 32, borderRadius: 7, border: "none", cursor: "pointer",
      background: active ? "var(--bg-active)" : "transparent", color: active ? "var(--accent)" : "var(--text-secondary)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <Icon size={16} />
    </button>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4, fontWeight: 500 }}>{label}</div>
      {children}
    </div>
  );
}

const inputStyle = { width: "100%", padding: "7px 9px", borderRadius: 7, border: "1px solid var(--border)", fontSize: 13, fontFamily: FONT_BODY, outline: "none", background: "var(--bg-app)", color: "var(--text-primary)" };
const actionBtnStyle = { display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 7, border: "1px solid var(--border)", background: "var(--bg-surface)", cursor: "pointer", fontSize: 13, color: "var(--text-primary)", fontWeight: 500 };

function LayerTree({ nodes, childrenOf, selectedId, setSelectedId, reparent, depth }) {
  const [over, setOver] = useState(null);
  return (
    <div>
      {nodes.map(n => {
        const kids = childrenOf(n.id);
        return (
          <div key={n.id}>
            <div
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", n.id)}
              onDragOver={(e) => { e.preventDefault(); setOver(n.id); }}
              onDragLeave={() => setOver(null)}
              onDrop={(e) => { e.preventDefault(); const childId = e.dataTransfer.getData("text/plain"); reparent(childId, n.id); setOver(null); }}
              onClick={() => setSelectedId(n.id)}
              style={{
                display: "flex", alignItems: "center", gap: 6, padding: "6px 6px", marginLeft: depth * 14,
                borderRadius: 6, cursor: "pointer", fontSize: 12.5,
                background: selectedId === n.id ? "var(--bg-active)" : over === n.id ? "var(--bg-hover)" : "transparent",
                color: selectedId === n.id ? "var(--accent)" : "var(--text-primary)",
              }}
            >
              {kids.length > 0 ? <ChevronDown size={12} /> : <span style={{ width: 12 }} />}
              {n.type === "frame" ? <Layers size={12} /> : n.type === "text" ? <Type size={12} /> : n.type === "circle" ? <Circle size={12} /> : n.type === "image" ? <ImageIcon size={12} /> : n.type === "cube" ? <Box size={12} /> : <Square size={12} />}
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n.name}</span>
            </div>
            {kids.length > 0 && <LayerTree nodes={kids} childrenOf={childrenOf} selectedId={selectedId} setSelectedId={setSelectedId} reparent={reparent} depth={depth + 1} />}
          </div>
        );
      })}
    </div>
  );
}

// ================= Export Modal =================
function ExportModal({ elements, onClose }) {
  const [lang, setLang] = useState("html");
  const active = LANGUAGES.find(l => l.id === lang);
  const code = useMemo(() => active.gen(elements), [lang, elements]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "var(--shadow-color)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ width: 720, maxHeight: "80vh", background: "var(--bg-surface)", borderRadius: 14, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontWeight: 600, fontSize: 14.5, color: "var(--text-primary)" }}>Export code</div>
          <div style={{ flex: 1 }} />
          <button onClick={onClose} style={{ border: "none", background: "none", cursor: "pointer", color: "var(--text-faint)" }}><X size={18} /></button>
        </div>
        <div style={{ display: "flex", gap: 6, padding: "12px 18px 0" }}>
          {LANGUAGES.map(l => (
            <button key={l.id} onClick={() => setLang(l.id)} style={{
              padding: "7px 13px", borderRadius: 7, border: "1px solid var(--border)", cursor: "pointer", fontSize: 12.5, fontWeight: 600,
              background: lang === l.id ? "var(--dark-btn-bg)" : "var(--bg-surface)", color: lang === l.id ? "var(--dark-btn-text)" : "var(--text-primary)",
            }}>{l.label}</button>
          ))}
        </div>
        <pre style={{ margin: "14px 18px", padding: 16, background: "#15161A", color: "#E4E2DC", borderRadius: 10, overflow: "auto", fontSize: 12.5, fontFamily: FONT_MONO, lineHeight: 1.6, flex: 1 }}>
          {code}
        </pre>
        <div style={{ display: "flex", gap: 8, padding: "0 18px 18px", justifyContent: "flex-end" }}>
          <button onClick={() => navigator.clipboard.writeText(code)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 15px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg-surface)", color: "var(--text-primary)", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
            <Copy size={14} /> Copy code
          </button>
        </div>
      </div>
    </div>
  );
}
