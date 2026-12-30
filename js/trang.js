(function () {
  'use strict';

  // ---- Nút chơi và tải: thông tin lấy từ js/phien-ban.js (CapNhatBanBuild.bat tự ghi) ----
  var ban = window.PHIEN_BAN || {};
  document.querySelectorAll('[data-ban]').forEach(function (nut) {
    var loai = nut.dataset.ban, tin = ban[loai];
    if (!tin) {
      nut.removeAttribute('href');
      nut.setAttribute('aria-disabled', 'true');
      nut.classList.add('cho');
      nut.textContent = loai === 'web' ? 'Bản web sắp có' : 'Sắp có';
      return;
    }
    if (loai !== 'web') {
      nut.href = tin.tep;
      if (!/^https?:/.test(tin.tep)) nut.setAttribute('download', '');
    }
  });
  document.querySelectorAll('[data-tin]').forEach(function (o) {
    var tin = ban[o.dataset.tin];
    o.textContent = tin ? tin.mb + ' MB, cập nhật ' + tin.ngay : 'Bản này đang được chuẩn bị.';
  });

  // Tệp tải nằm ở GitHub Releases. Chưa đăng thì hiện "Sắp có" thay vì để link hỏng.
  var kho = /github\.com\/([^/]+\/[^/]+)\/releases/.exec((ban.windows || ban.android || {}).tep || '');
  if (kho) {
    fetch('https://api.github.com/repos/' + kho[1] + '/releases/latest').then(function (r) {
      return r.status === 404 ? { assets: [] } : r.ok ? r.json() : null;
    }).then(function (d) {
      if (!d) return;
      ['windows', 'android'].forEach(function (loai) {
        var co = ban[loai] && d.assets.some(function (a) { return ban[loai].tep.split('/').pop() === a.name; });
        if (co) return;
        var nut = document.querySelector('[data-ban=' + loai + ']');
        nut.removeAttribute('href');
        nut.setAttribute('aria-disabled', 'true');
        nut.classList.add('cho');
        nut.textContent = 'Sắp có';
        document.querySelector('[data-tin=' + loai + ']').textContent = 'Bản này đang được chuẩn bị.';
      });
    }).catch(function () {});
  }

  // ---- Mười vùng đất ----
  var vung = [
    ['lang', 'Làng Khởi Đầu', 'Quê của Leo, với tháp chuông, hồ sen và khu chợ. Mọi manh mối đầu tiên đều nằm quanh đây.'],
    ['rung', 'Rừng Cổ Đại', 'Ánh nắng xuyên qua những tán cây nghìn năm. Có tiếng ai đó sột soạt gần bia đá.'],
    ['sa-mac', 'Tàn Tích Sa Mạc', 'Hai trụ obelisk đổ bóng về cùng một nơi trong vương quốc đã ngủ quên.'],
    ['nui-tuyet', 'Đỉnh Núi Tuyết', 'Giữ ngọn đuốc cháy qua trận gió Bắc để hơ ấm Rương Băng Giá.'],
    ['thu', 'Rừng Thu Hoạch', 'Đội trinh sát bí ngô đang cần người giỏi tìm manh mối.'],
    ['hai-tac', 'Vịnh Hải Tặc', 'Xác tàu đắm, ba viên đá xếp hình tam giác và câu đố của Râu Đen.'],
    ['pha-le', 'Hang Pha Lê', 'Năm cụm pha lê, năm nốt nhạc. Gõ đúng giai điệu thì lòng núi sẽ đáp lại.'],
    ['dao-troi', 'Đảo Trên Không', 'Những hòn đảo xanh trôi giữa biển mây, nối nhau bằng cầu treo.'],
    ['tet', 'Thị Trấn Lễ Hội Tết', 'Hoa đào bay khắp phố, và tượng Rồng Vàng đang giữ một bí mật.'],
    ['den-tho', 'Đền Thờ Cổ Đại', 'Bốn tượng Kỳ Lân canh hồ sen. Chặng cuối của chuyến đi.']
  ];
  var anh = document.getElementById('anh-vung'), ten = document.getElementById('ten-vung'), ta = document.getElementById('ta-vung');
  var chang = document.getElementById('chang');
  vung.forEach(function (v, i) {
    var nut = document.createElement('button');
    nut.type = 'button';
    nut.innerHTML = '<span>' + (i + 1) + '</span>' + v[1];
    nut.setAttribute('aria-pressed', i === 0);
    nut.addEventListener('click', function () {
      anh.src = 'img/vung-' + v[0] + '.webp';
      anh.alt = 'Bản đồ ' + v[1];
      ten.textContent = v[1];
      ta.textContent = v[2];
      Array.prototype.forEach.call(chang.children, function (n) { n.setAttribute('aria-pressed', n === nut); });
    });
    chang.appendChild(nut);
  });

  // ---- Kệ vật phẩm ----
  [
    ['01', 'La Bàn Đồng', 'Kim khẽ ấm lên khi kho báu ở gần.'],
    ['02', 'Sổ Tay Khảo Cổ', 'Lyra tặng để ghi manh mối.'],
    ['03', 'Kính Lúp Viền Đồng', 'Đọc được những nét chữ chìm rất mảnh.'],
    ['07', 'Bánh Mì Mật Ong', 'Có một chú cáo nhỏ chắc chắn sẽ thích.'],
    ['12', 'Đèn Lồng Gió Cát', 'Ngọn lửa không tắt trước gió lạnh.'],
    ['19', 'Ống Nhòm Hải Tặc', 'Râu Đen cho mượn để ngắm vịnh.'],
    ['24', 'Móc Neo Gió', 'Giữ thăng bằng trên cầu treo.'],
    ['30', 'Đồng Xu May Mắn', 'Leo đi và chạy nhanh hơn một chút.'],
    ['35', 'Bản Đồ Kho Báu Phụ', 'Đánh dấu 20 bí mật nhỏ khắp mười vùng.'],
    ['36', 'Bình Trà Gừng', 'Uống một ngụm là ấm người.'],
    ['40', 'La Bàn Hải Tặc', 'Hiện nhiệm vụ phụ trên bản đồ nhỏ.'],
    ['47', 'Kẹo Mứt Xuân', 'Ngọt như lời chúc đầu năm.']
  ].forEach(function (m) {
    var li = document.createElement('li');
    li.innerHTML = '<img src="img/vp-' + m[0] + '.webp" alt="" width="128" height="128" loading="lazy"><div><strong>' + m[1] + '</strong><span>' + m[2] + '</span></div>';
    document.getElementById('ke').appendChild(li);
  });

  // ---- Leo đi dọc con đường trong làng ----
  var moDau = document.querySelector('.mo-dau'), theGioi = document.querySelector('.the-gioi'), leo = document.querySelector('.leo');
  var dungYen = window.matchMedia('(prefers-reduced-motion: reduce)');
  var W, H, rong, x = 0.36, huong = 1, truoc = 0, dangChay = false;
  function doKhung() {
    W = moDau.clientWidth; H = moDau.clientHeight;
    rong = Math.max(H * 2.7, W * 1.5);          // con đường nằm giữa bản đồ, ở 80% chiều cao màn hình
    theGioi.style.width = rong + 'px';
    ve();
  }
  function ve() {
    var cam = Math.min(Math.max(x * rong - W * 0.62, 0), rong - W);
    theGioi.style.transform = 'translate3d(' + -cam + 'px,' + (H * 0.8 - rong * 0.3) + 'px,0)';
    leo.style.transform = 'translate3d(' + (x * rong - leo.offsetWidth / 2) + 'px,' + (rong * 0.306 - leo.offsetHeight) + 'px,0) scaleX(' + huong + ')';
  }
  function buoc(t) {
    if (!dangChay) return;
    var dt = Math.min((t - truoc) / 1000, 0.05); truoc = t;
    x += huong * dt * 95 / rong;
    if (x > 0.9) huong = -1;
    if (x < 0.12) huong = 1;
    ve();
    requestAnimationFrame(buoc);
  }
  new IntersectionObserver(function (e) {
    var nen = e[0].isIntersecting && !dungYen.matches;
    if (nen && !dangChay) { dangChay = true; truoc = performance.now(); requestAnimationFrame(buoc); }
    if (!nen) dangChay = false;
  }).observe(moDau);
  window.addEventListener('resize', doKhung);
  doKhung();
})();
