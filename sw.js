/* 세종 생활정보 — 최소 서비스워커 (홈 화면에 추가 설치 조건) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
