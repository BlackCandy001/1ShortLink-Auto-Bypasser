// 1ShortLink URL Extractor PRO - background.js

let isActive = true;

// Khởi tạo trạng thái khi cài đặt
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ active: isActive });
  if (chrome.sidePanel) {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(console.error);
  }
  updateBadge();
});

// Cập nhật số lượng trên icon (badge) và trạng thái hoạt động
function updateBadge() {
  chrome.storage.local.get(['active', 'urls'], (data) => {
    const active = data.active !== false;
    const urlCount = data.urls ? data.urls.length : 0;

    if (!active) {
      // Hiển thị OFF khi tắt
      chrome.action.setBadgeText({ text: 'OFF' });
      chrome.action.setBadgeBackgroundColor({ color: '#FF0000' });
    } else {
      // Hiển thị số lượng link bắt được
      chrome.action.setBadgeText({ text: urlCount > 0 ? urlCount.toString() : '' });
      chrome.action.setBadgeBackgroundColor({ color: '#3686ff' });
    }
  });
}

// Bật/Tắt extension khi click vào biểu tượng icon
chrome.action.onClicked.addListener((tab) => {
  // Side panel sẽ tự động mở do cấu hình ở trên
  updateBadge();
});

// Lắng nghe tin nhắn từ content script để cập nhật badge và xử lý link
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'UPDATE_COUNT') {
    updateBadge();
  } else if (message.type === 'RESOLVE_URL') {
    resolveUrlAndSave(message.url, message.title);
  }
});

async function resolveUrlAndSave(shortUrl, title) {
  try {
    // Tự động mở URL trong một tab ẩn (chạy nền) để tránh bị block bởi CORS/Cloudflare
    chrome.tabs.create({ url: shortUrl, active: false }, (tab) => {
      const tabId = tab.id;
      
      const listener = (updatedTabId, changeInfo, updatedTab) => {
        if (updatedTabId === tabId && changeInfo.url) {
          try {
            const urlObj = new URL(changeInfo.url);
            
            // Nếu URL chuyển hướng có chứa tham số 'url=' (như blitly.io)
            const urlParam = urlObj.searchParams.get('url');
            if (urlParam) {
              const finalUrl = decodeURIComponent(urlParam);
              saveUrlToStorage(finalUrl, title);
              
              // Đóng tab và gỡ listener
              chrome.tabs.remove(tabId);
              chrome.tabs.onUpdated.removeListener(listener);
            }
          } catch (e) {
            console.error("Lỗi khi parse URL:", e);
          }
        }
      };

      chrome.tabs.onUpdated.addListener(listener);

      // Đóng tab sau 10 giây nếu không lấy được (timeout)
      setTimeout(() => {
        chrome.tabs.onUpdated.removeListener(listener);
        chrome.tabs.get(tabId, (t) => {
          if (!chrome.runtime.lastError && t) {
            // Fallback lưu shortUrl gốc nếu thất bại
            saveUrlToStorage(shortUrl, title);
            chrome.tabs.remove(tabId);
          }
        });
      }, 10000);
    });

  } catch (error) {
    console.error("Lỗi khi mở tab resolve url:", error);
    saveUrlToStorage(shortUrl, title);
  }
}

function saveUrlToStorage(fullUrl, title) {
  chrome.storage.local.get(['urls'], (data) => {
    let urls = data.urls || [];
    
    const existingIndex = urls.findIndex(u => u.url === fullUrl);
    if (existingIndex !== -1) return; // Đã tồn tại

    const newUrl = {
      url: fullUrl,
      title: title || '1ShortLink Redirect',
      addedAt: Date.now()
    };

    urls.push(newUrl);
    chrome.storage.local.set({ urls: urls }, () => {
      updateBadge(); // Cập nhật ngay sau khi lưu
      // Cập nhật các tab đang mở sidebar
      chrome.runtime.sendMessage({ type: 'UPDATE_COUNT' }).catch(() => {});
    });
  });
}
