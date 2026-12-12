/* ─────────────────────────────────────────────
   Marco Leone Mondin · le poche righe di JavaScript del sito
   1. ricompone l'email nella pagina About
   2. ordina e filtra i libri nella pagina Books
   3. apre le foto a schermo intero nella pagina Photos
   ───────────────────────────────────────────── */

(function () {
  "use strict";

  setupEmail();
  setupBooks();
  setupLightbox();

  /* 1. Email ─────────────────────────────── */

  function setupEmail() {
    document.querySelectorAll("a.email").forEach(function (link) {
      var address = link.dataset.user + "@" + link.dataset.domain;
      link.href = "mailto:" + address;
      link.textContent = address;
    });
  }

  /* 2. Libri ─────────────────────────────── */

  function setupBooks() {
    var list = document.getElementById("book-list");
    var data = document.getElementById("books-data");
    var controls = document.querySelector(".book-controls");
    if (!list || !data || !controls) return;

    var books = JSON.parse(data.textContent);
    var state = { sort: "lettura", filter: "tutti" };

    controls.hidden = false;

    controls.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.sort) state.sort = button.dataset.sort;
      if (button.dataset.filter) state.filter = button.dataset.filter;

      controls.querySelectorAll("button").forEach(function (b) {
        var active = b.dataset.sort ? b.dataset.sort === state.sort : b.dataset.filter === state.filter;
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      render();
    });

    function render() {
      var visible = books.filter(function (book) {
        return state.filter === "tutti" || book.stato === state.filter;
      });

      list.textContent = "";

      if (state.sort === "lettura") {
        addGroup("In lettura", withStatus(visible, "in lettura"), false);

        var read = withStatus(visible, "letto");
        var years = unique(read.map(function (book) { return book.anno || ""; }));
        years.sort(function (a, b) { return b - a; });
        years.forEach(function (year) {
          var items = read.filter(function (book) { return (book.anno || "") === year; });
          addGroup(year === "" ? "Letti" : String(year), items, false);
        });

        addGroup("Da leggere", withStatus(visible, "da leggere"), false);
      } else {
        var sorted = visible.slice().sort(function (a, b) {
          return compare(surname(a), surname(b)) || compare(a.titolo, b.titolo);
        });
        var letters = unique(sorted.map(initial));
        letters.forEach(function (letter) {
          addGroup(letter, sorted.filter(function (book) { return initial(book) === letter; }), true);
        });
      }

      if (!list.children.length) {
        var empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = "Nessun libro.";
        list.appendChild(empty);
      }
    }

    function addGroup(title, items, showStatus) {
      if (!items.length) return;
      var section = element("section", "group");
      section.appendChild(element("h2", "group-title", title));
      var ul = element("ul", "book-list");
      items.forEach(function (book) { ul.appendChild(bookItem(book, showStatus)); });
      section.appendChild(ul);
      list.appendChild(section);
    }

    function bookItem(book, showStatus) {
      var li = element("li", "book");
      var main = element("div");
      main.appendChild(element("span", "book-title", book.titolo));
      main.appendChild(element("span", "book-author", book.autore));
      if (book.commento) main.appendChild(element("span", "book-note", book.commento));
      li.appendChild(main);
      if (showStatus) li.appendChild(element("span", "book-status", statusLabel(book)));
      return li;
    }

    function statusLabel(book) {
      if (book.stato === "letto") return book.anno ? "letto nel " + book.anno : "letto";
      return book.stato;
    }

    function withStatus(items, status) {
      return items.filter(function (book) { return book.stato === status; });
    }

    function surname(book) {
      return book.cognome || String(book.autore || "").split(" ").pop();
    }

    function initial(book) {
      return surname(book).normalize("NFD").charAt(0).toUpperCase();
    }

    function compare(a, b) {
      return String(a).localeCompare(String(b), "it", { sensitivity: "base" });
    }

    function unique(values) {
      return values.filter(function (value, index) { return values.indexOf(value) === index; });
    }
  }

  /* 3. Foto a schermo intero ─────────────── */

  function setupLightbox() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".photo-grid .photo"));
    if (!links.length) return;

    var current = 0;
    var box = element("div", "lightbox");
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo");

    var image = element("img");
    image.alt = "";
    var close = button("lightbox-close", "×", "Close");
    var prev = button("lightbox-prev", "←", "Previous photo");
    var next = button("lightbox-next", "→", "Next photo");
    var count = element("div", "lightbox-count");

    [image, close, prev, next, count].forEach(function (node) { box.appendChild(node); });
    document.body.appendChild(box);

    links.forEach(function (link, index) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        open(index);
      });
    });

    close.addEventListener("click", hide);
    prev.addEventListener("click", function () { show(current - 1); });
    next.addEventListener("click", function () { show(current + 1); });
    box.addEventListener("click", function (event) { if (event.target === box) hide(); });

    document.addEventListener("keydown", function (event) {
      if (box.hidden) return;
      if (event.key === "Escape") hide();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });

    // Scorrimento con il dito sul telefono
    var touchX = null;
    box.addEventListener("touchstart", function (event) { touchX = event.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (event) {
      if (touchX === null) return;
      var distance = event.changedTouches[0].clientX - touchX;
      if (Math.abs(distance) > 50) show(current + (distance < 0 ? 1 : -1));
      touchX = null;
    });

    function open(index) {
      box.hidden = false;
      document.body.classList.add("no-scroll");
      show(index);
      close.focus();
    }

    function show(index) {
      current = (index + links.length) % links.length;
      image.src = links[current].href;
      count.textContent = (current + 1) + " / " + links.length;
    }

    function hide() {
      box.hidden = true;
      document.body.classList.remove("no-scroll");
      links[current].focus();
    }

    function button(className, text, label) {
      var b = element("button", className, text);
      b.type = "button";
      b.setAttribute("aria-label", label);
      return b;
    }
  }

  /* Utilità ─────────────────────────────── */

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
})();
