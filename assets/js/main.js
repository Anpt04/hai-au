// Menu mobile
document.querySelectorAll(".menu-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelector(".nav").classList.toggle("open");
  });
});

// Tabs (trang chi tiết)
document.querySelectorAll(".tab-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".tab-btn, .tab-panel").forEach(function (el) {
      el.classList.remove("active");
    });
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Đổi ảnh chính khi bấm thumbnail
document.querySelectorAll(".thumbs .t").forEach(function (t) {
  t.addEventListener("click", function () {
    document.querySelectorAll(".thumbs .t").forEach(function (x) { x.classList.remove("active"); });
    t.classList.add("active");
    var main = document.querySelector(".main-img img");
    if (main) main.src = t.querySelector("img").src;
  });
});

// Danh sách Phường/Xã theo Tỉnh/Thành (ví dụ – thay bằng API/dữ liệu thật)
var wards = {
  "Hà Nội": ["Phường Cầu Giấy", "Phường Dịch Vọng", "Phường Ô Chợ Dừa", "Xã Đông Anh"],
  "TP. Hồ Chí Minh": ["Phường Bến Nghé", "Phường Thảo Điền", "Xã Củ Chi"],
  "Hải Phòng": ["Phường Hồng Bàng", "Phường Lê Chân"],
  "Đà Nẵng": ["Phường Hải Châu", "Phường Thanh Khê"]
};
var province = document.getElementById("province");
var ward = document.getElementById("ward");
if (province && ward) {
  province.addEventListener("change", function () {
    ward.innerHTML = '<option value="">Chọn Phường / Xã</option>';
    (wards[province.value] || []).forEach(function (w) {
      var o = document.createElement("option");
      o.textContent = w;
      ward.appendChild(o);
    });
  });
}

// Validate form đăng ký tư vấn
document.querySelectorAll("form.form").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll("[required]").forEach(function (input) {
      var field = input.closest(".field");
      var valid = input.value.trim() !== "";
      if (input.type === "tel") valid = /^(0|\+84)\d{9}$/.test(input.value.replace(/\s/g, ""));
      field.classList.toggle("error", !valid);
      if (!valid) ok = false;
    });
    if (ok) {
      form.querySelector(".form-success").style.display = "block";
      // TODO: gửi dữ liệu về server, ví dụ: fetch("/api/tu-van", { method: "POST", body: new FormData(form) })
      form.reset();
    }
  });
});
