// ===== 設定ファイル =====
// ここの「値」の部分だけ書き換えてください（コロン「:」の右側）。
// 行の終わりのカンマ「,」や、文字を囲む ' ' は消さないでください。// から右側はメモなので、自由に書き換えてOKです。
// 項目をまるごと消した場合は、index.html に入っている初期値で動きます。
window.SETTINGS = {
  API: 'https://script.google.com/macros/s/AKfycbz_qORe0kopvXe88i6ESel1nWPjRn5y02u4HvvLz3sAcSQlubKn7F9Ig7cftn4yWeMgqw/exec',
  FORM_ANSWER: 'https://docs.google.com/forms/d/e/1FAIpQLSdPd_Qb4IHCFfQOR2Srsun_k3sygtGg8QTjwHjinnkb9BevZQ/viewform?usp=header',
  FORM_JOIN: 'https://docs.google.com/forms/d/e/1FAIpQLSd1hidiZQlB1U8OjVSGiuwFwNhV-1fSTFIu9Eg9lPMo2YGI9w/viewform?usp=header',
  MAX_CHARS: 10,  // 出題者1人あたりのキャラ数の上限。作者ページで、この数に足りない分だけ灰色の空の枠を表示する
  EXTRA_ROWS: 3,  // トップページに、空の枠を何行ぶん追加するか（0なら追加なし）
  SOUND_ON: true,  // ボタンのクリック音を鳴らすか（falseで無効）
  SOUND_VOL: 0.1,  // クリック音の音量（0で無音、1で元の音量）
  SCAN_ON: false,  // 壁紙の上に流れる白い横線を出すか（falseで無効）
  SCAN_THICK: 3,  // 線の太さ(px)
  SCAN_GAP: 4,  // 線の間隔(px)
  SCAN_SPEED: 0.6,  // 線が1周期(太さ+間隔)ぶん下に流れる秒数
  SCAN_OPACITY: [0.15, 0.1],  // 濃さの変化（最初→最後）。0.2→0.1は「透明度80%→90%」
  SCAN_PULSE: 0.2,  // 濃さが変わるのにかける秒数（最後まで行ったらすぐ最初に戻る）
  SCAN_MOBILE: true,  // スマホでも出すか
  SCAN_FRONT: false,  // true：全てのコンテンツの手前に出す／false：壁紙の手前・ウィンドウやメニューの後ろに出す
  HERO_SCAN_ON: true,  // 作者個別ページ上部（ニックネームが出る暗いイラスト）の上にも線を出すか（壁紙側の線のON/OFFとは別）
  HERO_SCAN_OPACITY: [0.1, 0.05],  // その部分の濃さの変化（最初→最後）。壁紙側のSCAN_OPACITYとは別
  CREATOR_ARROWS: false,  // true：作者個別ページ上部に「前/次の作者へ」の矢印を出す／false：出さない
  ICON_BTN: 'bottom',  // キャラページの作者アイコンボタンの位置。'top'：右上／'bottom'：右下／'off'：表示しない
  COUNTER_ON: true,  // true：ウィンドウの下に訪問者数を表示する／false：表示しない（表示しなくても、裏では両方とも数え続けます）
  COUNTER_KIND: 'browser',  // 表示する数。'browser'：訪問者数（ブラウザ1つにつき1回）／'login'：パスワード認証が行われた回数
  COUNTER_TEXT: 'あなたは {n} 人目の訪問者です',  // 表示する文。{n} の部分が6桁の数字（下線つき）になります
  NAME_BREAK_AFTER: '・＝=',  // 正解の名前で、この記号の「次」で改行する。記号をそのまま並べて書く（区切りは不要）。名前全体で改行は1回だけ
  NAME_BREAK_BEFORE: '(（「/／',  // 正解の名前で、この記号の「1つ前」で改行する。こちらのほうが優先される。記号をそのまま並べて書く
  SCROLL_THUMB: 1/2,  // 右側の飾りスクロールバーの、つまみ（ピンクの部分）の長さ。画面の高さに対する割合（1/8＝画面の高さの8分の1。大きくすると長くなる）
  WIN_MARGIN: 3,  // PC表示で、ウィンドウの上と下のピンクの余白を、今までに足す大きさ（単位はrem。大きいほど広い。0なら今までどおり）。スマホでは常に0
  CARD_TITLE_ON: false,  // 作者ページの各キャラクター枠の上の、「キャラクターn人目」と書かれたピンクの帯を出すか。false：出さない／true：出す（falseのとき、下の CARD_TITLE_ で始まる4項目は使われません）
  CARD_TITLE_SIZE: 2,  // 作者ページの「キャラクターn人目」の文字の大きさ（rem）。スマホでは、この約1.09倍になります
  CARD_TITLE_TOP: 1.20,  // その文字の上の余白（rem）
  CARD_TITLE_BOTTOM: 0.87,  // その文字の下の余白（rem）
  CARD_TITLE_LEFT: 'auto',  // その文字の左の余白。'auto'：下の画像の左端にそろえる（PC・スマホとも）／数字（rem）：その大きさの余白（スマホでも同じ数字）
  CREATOR_GAP: 1,  // 作者ページで、上側のセクション（イラスト背景・戻るボタン・投稿ボタン）と、その下のキャラクター一覧の間に、今までに足す余白（rem）。大きいほど広い。0なら今までどおり（PC・スマホ共通）
  LOADING_ALIGN: 'center',  // ロード画面の「Connecting...」とプログレスバーの位置。'center'：中央揃え／'left'：左揃え
  SHOW_EMPTY_TEASER: false,  // 作者ページで、ミリしらがまだ1つも投稿されていないキャラにも、「【つまみ読み】このキャラのミリしらより抜粋！」の文字と「まだミリしらが投稿されていません」の枠を出すか。false：出さない／true：出す（ミリしらがあるキャラには、この設定に関係なく出ます）
  EMPTY_BTN_POS: 'center',  // 作者ページ（PC）で、つまみ読みが出ていないキャラの「キャラクター詳細」ボタンを、枠内右のどこに出すか。'top'：上／'center'：上下の中央／'bottom'：下（スマホでは画像の下に出るので、この設定は関係しません）
  HIDE_LIST_BTN: true,  // キャラページで、1つ前に見ていたページが「そのキャラの創作者の個別ページ」だったとき、「〇〇さんのキャラ一覧へ」ボタンを隠すか。true：隠す（「前のページに戻る」だけ出る）／false：いつも出す
  LIST_BTN_SIDE: 'right',  // キャラページで、「〇〇さんのキャラ一覧へ」ボタンを出す位置。'left'：「前のページに戻る」の左／'right'：右
  NAV_BTN_ON: true,  // キャラページのイラストの下の「◀ ▶（前/次のキャラクターへ移動）」ボタンを出すか。true：出す（ただし下の設定で隠れる場合あり）／false：どこから来ても、いつも出さない
  NAV_HIDE_FROM_LATEST: true,  // 1つ前に見ていたページが「最新の回答」ページだったとき、「◀ ▶」ボタンを隠すか。true：隠す／false：隠さない（上の NAV_BTN_ON が false のときは、この設定に関係なく隠れます）
  THEME: 'classic',  // サイト全体の色のテーマ。名前か番号で指定します（下の一覧）。※いまは管理人が決めた1つが全員に表示されます
  // 'classic' (1)：クラシック（今のまま）／'soft' (2)：ピンク（落ち着いた）／'dark' (3)：ダーク／'mono' (4)：モノクロ
  // 'dark-orange' (5)：ダーク×オレンジ／'mac' (6)：初代Macintosh／'gb' (7)：ゲームボーイ風／'nuclear' (8)：NUCLEAR
  // 'pastel' (9)：PASTEL／'mossy' (10)：MOSSY／'lavender' (11)：LAVENDER／'oldncold' (12)：OLDNCOLD
  WALL_PIXEL: 1,  // 壁紙が市松模様になるテーマ（mac・gb）で、市松模様の1マスの大きさ（ピクセル数）。1が一番細かい。2・3…と増やすと粗くなる
  // 説明文の中の \n は改行になります
  DESC: '　「オリジナルキャラクターミリしら企画」では、みなさんの自作キャラクターを題材に，みんなで\n「こいつこういうキャラなんじゃね？」「こいつ絶対こんな過去あってほしくね？」などある事ない事書いて楽しむ創作者同好会の企画となっています！みなさんの投稿をお待ちしています！\n（キャラクターの投稿・ミリしらの投稿からサイト反映まで数分のタイムラグが生じる可能性があります）',
};
