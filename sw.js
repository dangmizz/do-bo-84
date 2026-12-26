// Thay cho bản Đổ Bộ 84 đã cài: mọi lần mở trang đều chuyển sang Colony Space.
// Không tự thay khi trận đang mở: chờ người chơi bấm Cập nhật, hoặc chờ game đóng hẳn.
// Không xoá kho đệm ở đây: Colony Space dùng chung tên miền và tự dọn kho cũ.
self.addEventListener('message', e => { if (e.data === 'dung-ban-moi') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(Response.redirect('/colony-space/' + new URL(e.request.url).search, 302));
});
