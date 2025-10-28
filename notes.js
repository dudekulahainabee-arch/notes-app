const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

// Load notes from localStorage
window.onload = loadNotes;

// Add note event
addNoteBtn.addEventListener("click", () => {
  const noteText = noteInput.value.trim();
  if (noteText === "") {
    alert("Please write something!");
    return;
  }

  const note = { id: Date.now(), text: noteText };
  saveNoteToLocalStorage(note);
  noteInput.value = "";
  displayNotes();
});

// Save note to localStorage
function saveNoteToLocalStorage(note) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Load and display notes
function loadNotes() {
  displayNotes();
}

// Display notes
function displayNotes() {
  notesContainer.innerHTML = "";
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.forEach((note) => {
    const noteDiv = document.createElement("div");
    noteDiv.className = "note";
    noteDiv.innerHTML = `
      <p>${note.text}</p>
      <button class="delete-btn" onclick="deleteNote(${note.id})">Delete</button>
    `;
    notesContainer.appendChild(noteDiv);
  });
}

// Delete note
function deleteNote(id) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes = notes.filter((note) => note.id !== id);
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}