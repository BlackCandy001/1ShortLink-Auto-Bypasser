// 1ShortLink URL Extractor - sidebar.js

let urls = [];

// Khởi tạo và lắng nghe thay đổi từ storage
chrome.storage.local.get(['urls'], (data) => {
  urls = data.urls || [];
  renderUrls();
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.urls) {
    urls = changes.urls.newValue || [];
    renderUrls();
  }
});

function renderUrls() {
  const list = document.getElementById('url-list');
  if (!list) return;

  if (urls.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔗</div>
        <div class="empty-text">Chưa bắt được link nào.</div>
        <div class="empty-subtext">Hãy mở một trang 1shortlink.com để bắt đầu tự động trích xuất.</div>
      </div>
    `;
    return;
  }

  list.innerHTML = '';

  urls.forEach((item, index) => {
    const dateStr = item.addedAt ? new Date(item.addedAt).toLocaleString('vi-VN') : 'Không rõ';

    const itemEl = document.createElement('div');
    itemEl.className = 'url-item';
    itemEl.innerHTML = `
      <div class="url-card-main">
        <div class="url-info">
          <div class="url-title" title="${item.title}">${item.title}</div>
          <div class="url-meta">
            <span class="meta-tag time">${dateStr}</span>
          </div>
        </div>
      </div>
      <textarea class="url-textarea" readonly>${item.url}</textarea>
      <div class="url-footer">
        <div class="item-actions">
          <button class="btn btn-secondary btn-small btn-copy" data-index="${index}">Copy</button>
          <button class="btn btn-primary btn-small btn-open" data-index="${index}">Open</button>
          <button class="btn btn-danger-text btn-small btn-remove" data-index="${index}">Remove</button>
        </div>
      </div>
    `;
    list.appendChild(itemEl);
  });

  // Gán sự kiện
  document.querySelectorAll('.btn-copy').forEach(btn => {
    btn.onclick = (e) => {
      const index = e.target.dataset.index;
      navigator.clipboard.writeText(urls[index].url);
      const originalText = e.target.innerText;
      e.target.innerText = 'Đã copy!';
      setTimeout(() => e.target.innerText = originalText, 1000);
    };
  });

  document.querySelectorAll('.btn-open').forEach(btn => {
    btn.onclick = (e) => {
      const index = e.target.dataset.index;
      window.open(urls[index].url, '_blank');
    };
  });

  document.querySelectorAll('.btn-remove').forEach(btn => {
    btn.onclick = (e) => {
      const index = e.target.dataset.index;
      urls.splice(index, 1);
      chrome.storage.local.set({ urls: urls });
      chrome.runtime.sendMessage({ type: 'UPDATE_COUNT' });
    };
  });
}

// Các nút Header
document.getElementById('clear-btn').addEventListener('click', () => {
  urls = [];
  chrome.storage.local.set({ urls: urls });
  chrome.runtime.sendMessage({ type: 'UPDATE_COUNT' });
});

document.getElementById('open-all-btn').addEventListener('click', () => {
  if (urls.length === 0) return;
  urls.forEach(u => {
    // Sẽ mở tuần tự từng URL trong các tab mới
    chrome.tabs.create({ url: u.url, active: false });
  });
});

// Xử lý Export
document.getElementById('export-btn').addEventListener('click', () => {
  if (urls.length === 0) return;
  
  const format = document.getElementById('export-format').value;
  let text = '';
  let filename = `1shortlink_links_${new Date().getTime()}`;
  let type = 'text/plain';

  switch (format) {
    case 'json':
      text = JSON.stringify(urls, null, 2);
      filename += '.json';
      type = 'application/json';
      break;

    default: // txt
      text = urls.map(u => {
        let info = `Title: ${u.title}\n`;
        if (u.addedAt) info += `Time: ${new Date(u.addedAt).toLocaleString('vi-VN')}\n`;
        info += `URL: ${u.url}\n`;
        return info;
      }).join('\n---\n\n');
      filename += '.txt';
  }

  const blob = new Blob([text], { type: type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
});
