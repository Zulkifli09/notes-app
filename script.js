// Catatan Cepat — CRUD notes app dengan localStorage sebagai penyimpanan.

const STORAGE_KEY = "quicknotes.notes.v1";

let notes = loadNotes();
let activeId = null;

const noteListEl = document.getElementById("note-list");
const searchEl = document.getElementById("search");
const emptyStateEl = document.getElementById("empty-state");
const editorAreaEl = document.getElementById("editor-area");
const titleEl = document.getElementById("note-title");
const tagsEl = document.getElementById("note-tags");
const bodyEl = document.getElementById("note-body");
const metaEl = document.getElementById("note-meta");

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function createNote() {
  const note = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: "",
    tags: "",
    body: "",
    updatedAt: Date.now(),
  };
  notes.unshift(note);
  saveNotes();
  activeId = note.id;
  renderList();
  renderEditor();
  titleEl.focus();
}

function updateActiveNote() {
  const note = notes.find((n) => n.id === activeId);
  if (!note) return;
  note.title = titleEl.value;
  note.tags = tagsEl.value;
  note.body = bodyEl.value;
  note.updatedAt = Date.now();
  saveNotes();
  renderList();
}

function deleteActiveNote() {
  if (!activeId) return;
  notes = notes.filter((n) => n.id !== activeId);
  saveNotes();
  activeId = null;
  renderList();
  renderEditor();
}

function selectNote(id) {
  activeId = id;
  renderList();
  renderEditor();
}

function formatDate(ts) {
  return new Date(ts).toLocaleString("id-ID", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

function renderList() {
  const query = searchEl.value.trim().toLowerCase();
  const filtered = notes.filter((n) => {
    if (!query) return true;
    return (
      n.title.toLowerCase().includes(query) ||
      n.body.toLowerCase().includes(query) ||
      n.tags.toLowerCase().includes(query)
    );
  });

  noteListEl.innerHTML = "";

  if (filtered.length === 0) {
    const div = document.createElement("div");
    div.className = "note-item-empty";
    div.textContent = notes.length === 0 ? "Belum ada catatan." : "Tidak ada hasil.";
    noteListEl.appendChild(div);
    return;
  }

  filtered.forEach((note) => {
    const item = document.createElement("div");
    item.className = "note-item" + (note.id === activeId ? " active" : "");
    item.innerHTML = `
      <p class="note-item-title">${escapeHtml(note.title) || "(Tanpa judul)"}</p>
      <p class="note-item-preview">${escapeHtml(note.body.slice(0, 60)) || "Catatan kosong"}</p>
    `;
    item.addEventListener("click", () => selectNote(note.id));
    noteListEl.appendChild(item);
  });
}

function renderEditor() {
  const note = notes.find((n) => n.id === activeId);
  if (!note) {
    emptyStateEl.hidden = false;
    editorAreaEl.hidden = true;
    return;
  }
  emptyStateEl.hidden = true;
  editorAreaEl.hidden = false;
  titleEl.value = note.title;
  tagsEl.value = note.tags;
  bodyEl.value = note.body;
  metaEl.textContent = `Terakhir diubah: ${formatDate(note.updatedAt)}`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.getElementById("btn-new").addEventListener("click", createNote);
document.getElementById("btn-delete").addEventListener("click", deleteActiveNote);
searchEl.addEventListener("input", renderList);
[titleEl, tagsEl, bodyEl].forEach((el) => el.addEventListener("input", updateActiveNote));

renderList();
renderEditor();
