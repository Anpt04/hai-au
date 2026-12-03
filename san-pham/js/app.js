/* =========================================================
   Trang sản phẩm dạng 1 trang (không reload):
   - Danh sách theo danh mục:  index.html#/dau-keo
   - Chi tiết 1 sản phẩm:      index.html#/dau-keo/h7-450hp
   Dữ liệu lấy từ js/products.js
   ========================================================= */
(function () {
  "use strict";

  var THUMB_VISIBLE = 5;   // số ảnh nhỏ hiển thị tối đa
  var THUMB_GAP = 10;      // phải bằng gap của .thumb-track trong CSS
  var state = { sort: "new", imgIndex: 0, thumbStart: 0, current: null, rendered: false };

  var CATS = window.CATEGORIES || [];
  var PRODS = window.PRODUCTS || [];
  var HOME = "../trang-chu/index.html";

  var $ = function (s) { return document.querySelector(s); };
  var state = { sort: "new", imgIndex: 0, current: null, rendered: false };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function getCat(slug) { return CATS.filter(function (c) { return c.slug === slug; })[0]; }
  function getProd(id) { return PRODS.filter(function (p) { return p.id === id; })[0]; }
  function inCat(slug) { return PRODS.filter(function (p) { return p.cat === slug; }); }
  function link(cat, id) { return "#/" + cat + (id ? "/" + id : ""); }

  // Chạy lại animation chuyển màn hình
  function swapView(el) {
    el.hidden = false;
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
  }

  function setBreadcrumb(cat, prod) {
    var h = '<a href="' + HOME + '">&#8962;</a><span class="sep">&rsaquo;</span>' +
      '<a href="' + HOME + '">Trang chủ</a><span class="sep">&rsaquo;</span>' +
      '<a href="' + link(CATS[0].slug) + '">Sản phẩm</a><span class="sep">&rsaquo;</span>';
    if (prod) {
      h += '<a href="' + link(cat.slug) + '">' + esc(cat.name) + '</a><span class="sep">&rsaquo;</span>' +
        "<strong>" + esc(prod.name) + "</strong>";
    } else {
      h += "<span>" + esc(cat.name) + "</span>";
    }
    $("#breadcrumb").innerHTML = h;
  }

  /* ---------- Màn danh sách ---------- */
  function cardHTML(p) {
    return '<article class="product-card" data-href="' + link(p.cat, p.id) + '">' +
      '<div class="thumb"><img src="' + esc(p.images[0]) + '" alt="' + esc(p.name) + '"></div>' +
      "<h3>" + esc(p.name) + "</h3>" +
      '<a href="' + link(p.cat, p.id) + '" class="btn">&rsaquo; Xem chi tiết</a>' +
      "</article>";
  }

  function renderGrid(catSlug) {
    var items = inCat(catSlug).slice();
    if (state.sort === "az") {
      items.sort(function (a, b) { return a.name.localeCompare(b.name, "vi"); });
    }
    $("#product-grid").innerHTML = items.length
      ? items.map(cardHTML).join("")
      : '<p class="empty">Danh mục này chưa có sản phẩm.</p>';
  }

  function renderList(cat) {
    $("#banner-title").textContent = cat.name;
    $("#banner-tagline").textContent = cat.tagline;
    $("#banner-img").src = cat.banner;
    $("#banner-img").alt = cat.name;
    $("#cat-title").textContent = cat.name;

    $("#sidebar-links").innerHTML = CATS.map(function (c) {
      var on = c.slug === cat.slug;
      return '<a href="' + link(c.slug) + '"' + (on ? ' class="active"' : "") + ">" +
        esc(c.name) + (on ? " <span>&rsaquo;</span>" : "") + "</a>";
    }).join("");

    renderGrid(cat.slug);
    setBreadcrumb(cat, null);
    document.title = cat.name + " – Hải Âu";

    $("#view-detail").hidden = true;
    $("#banner").hidden = false;
    swapView($("#view-list"));
  }

  /* ---------- Màn chi tiết ---------- */
  // Đẩy dải ảnh nhỏ sang trái/phải để ảnh đang chọn luôn nằm trong 5 ô hiển thị
  function slideThumbs() {
    var list = $("#d-thumbs");
    var track = list.firstElementChild;
    if (!track || !track.children.length) return;
    var n = track.children.length;
    var step = track.children[0].offsetWidth + THUMB_GAP;
    var visible = Math.min(THUMB_VISIBLE, Math.max(1, Math.floor((list.clientWidth + THUMB_GAP) / step)));

    if (state.imgIndex < state.thumbStart) state.thumbStart = state.imgIndex;
    if (state.imgIndex >= state.thumbStart + visible) state.thumbStart = state.imgIndex - visible + 1;
    state.thumbStart = Math.max(0, Math.min(state.thumbStart, n - visible));

    track.style.transform = "translateX(" + (-state.thumbStart * step) + "px)";
  }

  function setImage(i) {
    var p = state.current;
    if (!p) return;
    var n = p.images.length;
    state.imgIndex = (i + n) % n;
    $("#d-main-img").src = p.images[state.imgIndex];
    var thumbs = document.querySelectorAll("#d-thumbs .t");
    thumbs.forEach(function (t, idx) { t.classList.toggle("active", idx === state.imgIndex); });
    slideThumbs();
  }

  function specsHTML(specs) {
    var rows = "";
    for (var i = 0; i < specs.length; i += 2) {
      var a = specs[i], b = specs[i + 1];
      rows += "<tr><td>" + esc(a[0]) + "</td><td>" + esc(a[1]) + "</td>" +
        (b ? "<td>" + esc(b[0]) + "</td><td>" + esc(b[1]) + "</td>" : '<td colspan="2"></td>') + "</tr>";
    }
    return rows;
  }

  function fillProductSelect(p) {
    var html = '<option value="">Chọn sản phẩm</option>';
    CATS.forEach(function (c) {
      html += '<optgroup label="' + esc(c.name) + '">';
      inCat(c.slug).forEach(function (x) {
        html += '<option value="' + esc(x.id) + '">' + esc(x.name) + "</option>";
      });
      html += "</optgroup>";
    });
    var sel = $("#product");
    sel.innerHTML = html;
    sel.value = p.id;
    // để form.reset() sau khi gửi vẫn giữ đúng sản phẩm đang xem
    Array.prototype.forEach.call(sel.options, function (o) { o.defaultSelected = o.value === p.id; });
    $("#dang-ky-sp .form-success").style.display = "none";
  }

  function renderDetail(cat, p) {
    state.current = p;

    $("#d-badge").textContent = cat.name;
    $("#d-title").textContent = p.name;
    $("#d-sub").textContent = p.tagline;
    $("#d-desc").textContent = p.summary;
    $("#d-specs").innerHTML = specsHTML(p.specs);
    $("#tab-intro").textContent = p.intro;
    $("#tab-detail").innerHTML = "<ul class=\"detail-list\">" +
      p.detail.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";

    $("#d-thumbs").innerHTML = p.images.map(function (src, i) {
      return '<div class="t" data-i="' + i + '"><img src="' + esc(src) + '" alt=""></div>';
    }).join("");
    $("#d-main-img").alt = p.name;
    setImage(0);


    // (a) bọc các ảnh nhỏ trong .thumb-track và reset vị trí
    $("#d-thumbs").innerHTML = '<div class="thumb-track">' + p.images.map(function (src, i) {
      return '<div class="t" data-i="' + i + '"><img src="' + esc(src) + '" alt=""></div>';
    }).join("") + "</div>";
    $("#d-main-img").alt = p.name;
    state.thumbStart = 0;
    setImage(0);

    // về tab đầu tiên
    document.querySelectorAll(".tab-btn, .tab-panel").forEach(function (el) { el.classList.remove("active"); });
    document.querySelector('.tab-btn[data-tab="tab-intro"]').classList.add("active");
    $("#tab-intro").classList.add("active");

    fillProductSelect(p);

    // Sản phẩm tương tự: cùng danh mục trước, rồi tới các danh mục khác (tối đa 3)
    var others = PRODS.filter(function (x) { return x.id !== p.id; });
    others.sort(function (a, b) { return (b.cat === p.cat) - (a.cat === p.cat); });
    $("#d-related").innerHTML = others.slice(0, 3).map(function (x) {
      return '<article class="product-card" data-href="' + link(x.cat, x.id) + '">' +
        '<div class="thumb"><img src="' + esc(x.images[0]) + '" alt=""></div>' +
        "<h3>" + esc(x.name) + "</h3>" +
        '<a href="' + link(x.cat, x.id) + '" class="btn btn-outline">Xem chi tiết &rarr;</a></article>';
    }).join("");

    setBreadcrumb(cat, p);
    document.title = p.name + " – Hải Âu";

    $("#view-list").hidden = true;
    $("#banner").hidden = true;
    swapView($("#view-detail"));
    slideThumbs();
  }

  /* ---------- Router theo hash ---------- */
  function route() {
    var m = location.hash.match(/^#\/([^\/]+)(?:\/([^\/]+))?/);
    if (!m) {
      if (state.rendered) return;          // hash khác (vd. "#") sau lần đầu → bỏ qua
      history.replaceState(null, "", link(CATS[0].slug));
      m = [null, CATS[0].slug, null];
    }
    var cat = getCat(m[1]) || CATS[0];
    var prod = m[2] ? getProd(m[2]) : null;
    if (prod && prod.cat !== cat.slug) { cat = getCat(prod.cat) || cat; }

    if (prod) { renderDetail(cat, prod); } else { renderList(cat); }

    if (state.rendered) {                  // lần đầu không cuộn; các lần sau cuộn tới nội dung
      $("#breadcrumb").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    state.rendered = true;
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener("click", function (e) {
    // bấm vào cả thẻ sản phẩm (không chỉ nút) cũng mở chi tiết
    var card = e.target.closest(".product-card");
    if (card && !e.target.closest("a")) { location.hash = card.getAttribute("data-href"); return; }

    var t = e.target.closest("#d-thumbs .t");
    if (t) setImage(parseInt(t.getAttribute("data-i"), 10));
  });
  $("#thumb-prev").addEventListener("click", function () { setImage(state.imgIndex - 1); });
  $("#thumb-next").addEventListener("click", function () { setImage(state.imgIndex + 1); });

  $("#sort").addEventListener("change", function (e) {
    state.sort = e.target.value;
    var m = location.hash.match(/^#\/([^\/]+)/);
    renderGrid(m ? m[1] : CATS[0].slug);
  });

  window.addEventListener("hashchange", route);
  window.addEventListener("resize", slideThumbs);
  route();
})();
