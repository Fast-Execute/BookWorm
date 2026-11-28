/*
 * BookWorm web client.
 * Frontend: HTML + CSS.
 * Data/auth: Supabase JavaScript client backed by the SQL schema in /sql.
 *
 * Add the public Supabase URL/key through deployment configuration before
 * enabling live database access. Never put a service-role key in this file.
 */

const SUPABASE_URL = window.BOOKWORM_SUPABASE_URL || "";
const SUPABASE_PUBLISHABLE_KEY = window.BOOKWORM_SUPABASE_PUBLISHABLE_KEY || "";

const state = { books: [] };
const grid = document.querySelector("#book-grid");
const status = document.querySelector("#library-status");
const search = document.querySelector("#book-search");

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[char]));
}

function renderBooks(items) {
  if (!items.length) {
    grid.innerHTML = "";
    status.textContent = "No books match your search.";
    return;
  }
  status.textContent = "";
  grid.innerHTML = items.map(book => `
    <article class="book-card">
      <div class="cover">${escapeHtml(book.title)}</div>
      <div class="book-info">
        <h3>${escapeHtml(book.title)}</h3>
        <p>${escapeHtml(book.author)}</p>
        <div class="book-meta">
          <span>${book.published_year || "Digital edition"}</span>
          <span>${book.total_pages} pages</span>
        </div>
      </div>
    </article>
  `).join("");
}

function filterBooks() {
  const term = search.value.trim().toLowerCase();
  renderBooks(state.books.filter(book =>
    book.title.toLowerCase().includes(term) ||
    book.author.toLowerCase().includes(term)
  ));
}

async function loadBooks() {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    status.textContent = "Supabase configuration is not connected yet. The frontend is ready for the SQL-backed database.";
    return;
  }

  // Supabase REST can be called directly without adding another frontend framework.
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/books?select=id,title,author,description,cover_path,total_pages,published_year&is_active=eq.true&order=created_at.desc`,
    {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
      }
    }
  );

  if (!response.ok) throw new Error("Unable to load books from Supabase.");
  state.books = await response.json();
  renderBooks(state.books);
}

search.addEventListener("input", filterBooks);

document.querySelector("#admin-entry").addEventListener("click", () => {
  document.querySelector("#admin-dialog").showModal();
});

document.querySelector("#admin-close").addEventListener("click", () => {
  document.querySelector("#admin-dialog").close();
});

document.querySelector("#admin-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#admin-status").textContent =
    "Authentication wiring is the next implementation step. The SQL admin authorization layer is already in the repository.";
});

document.querySelector("#sign-in").addEventListener("click", () => {
  document.querySelector("#admin-dialog").showModal();
});

loadBooks().catch(error => {
  console.error(error);
  status.textContent = error.message;
});
