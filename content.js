// 1ShortLink URL Extractor - content.js

(function() {
  function extractUrl() {
    const redirectBtn = document.getElementById('redirect-link');
    if (redirectBtn) {
      const url = redirectBtn.getAttribute('data-href');
      if (url) {
        sendToBackground(url);
        return true;
      }
    }
    return false;
  }

  // Gửi URL đã mã hóa cho background giải mã
  function sendToBackground(fullUrl) {
    chrome.runtime.sendMessage({ 
      type: 'RESOLVE_URL', 
      url: fullUrl, 
      title: document.title || '1ShortLink Redirect'
    });
  }

  // Cố gắng tìm ngay khi script load
  if (!extractUrl()) {
    // Nếu chưa có, theo dõi sự thay đổi của DOM
    const observer = new MutationObserver((mutations) => {
      if (document.getElementById('redirect-link')) {
        if (extractUrl()) {
          observer.disconnect();
        }
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    
    // Fallback: Quét định kỳ trong 10 giây
    let attempts = 0;
    const interval = setInterval(() => {
        attempts++;
        if (extractUrl() || attempts > 20) {
            clearInterval(interval);
        }
    }, 500);
  }
})();
