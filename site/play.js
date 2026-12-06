// /play/<サーバーID> のページ: ランチャーを packhearth://play/<ID> で呼び出す。
// 入っていなければブラウザは何もしないので、ダウンロードの案内を見てもらう
const m = /^\/play\/(\d{1,9})\/?$/.exec(location.pathname);
const open = document.getElementById('open');
if (m) {
  const url = `packhearth://play/${m[1]}`;
  open.href = url;
  // ページを開いたら一度だけ自動で呼び出す(ブラウザの確認が出る)
  setTimeout(() => { location.href = url; }, 300);
} else {
  document.getElementById('title').textContent = 'リンクが正しくありません';
}
