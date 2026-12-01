// テスト用に使用する変数
const times: number[] = [];
let index: number;
let display_flag: boolean | null;
let startTime: number;
let missCount: number;
let controller: AbortController;

const ALPHABETS_L = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];

// テスト開始用
document.getElementById('test-start')?.addEventListener('click', testStart);
function testStart() {
  // テスト画面の表示
  document.querySelector<HTMLDivElement>('#pre-display')!.classList.toggle('hide');
  document.querySelector<HTMLDivElement>('#test-display')!.classList.toggle('hide');

  // 変数の初期化
  index = 0;
  missCount = 0;
  controller = new AbortController();
  document.querySelector<HTMLProgressElement>('#test-progress')!.value = index;

  // 反応を設定
  document.querySelector('#test-same')?.addEventListener(
    'pointerdown',
    () => {
      reactionFunction(true);
    },
    { signal: controller.signal },
  );
  document.querySelector('#test-different')?.addEventListener(
    'pointerdown',
    () => {
      reactionFunction(false);
    },
    { signal: controller.signal },
  );
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key.toLowerCase() === 'f' && !e.repeat) {
        reactionFunction(true);
      }
    },
    { signal: controller.signal },
  );
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key.toLowerCase() === 'j' && !e.repeat) {
        reactionFunction(false);
      }
    },
    { signal: controller.signal },
  );

  // 初回のテスト表示を設定
  setDisplayFunction();
}

// テスト表示を登録
function setDisplayFunction() {
  // 表示間隔の設定(1～6秒)
  const interval = 1000 + Math.random() * 5000;
  setTimeout(() => {
    const num = Math.floor(Math.random() * ALPHABETS_L.length);

    // 表示するものを一致させるか分岐
    if (Math.random() >= 0.5) {
      // 表示文字の設定
      const offset = 1 + Math.floor(Math.random() * (ALPHABETS_L.length - 1));
      const num2 = (num + offset) % ALPHABETS_L.length;
      document.querySelector<HTMLSpanElement>('#left-show-box')!.textContent = ALPHABETS_L[num];
      document.querySelector<HTMLSpanElement>('#right-show-box')!.textContent = ALPHABETS_L[num2];

      display_flag = false;
    } else {
      // 表示文字の設定
      document.querySelector<HTMLSpanElement>('#left-show-box')!.textContent = ALPHABETS_L[num];
      document.querySelector<HTMLSpanElement>('#right-show-box')!.textContent = ALPHABETS_L[num];

      display_flag = true;
    }
    startTime = performance.now();
    // 画面に表示
    document.querySelector<HTMLSpanElement>('#left-show-box')!.style.display = 'inline';
    document.querySelector<HTMLSpanElement>('#right-show-box')!.style.display = 'inline';
  }, interval);
}

// 反応後に実行する関数
function reactionFunction(reaction: boolean) {
  // 一致しているかチェック
  if (display_flag !== reaction) {
    missCount++;
    return;
  }

  // 結果を記録・進捗を表示
  times[index] = performance.now() - startTime;
  index++;
  display_flag = null;
  document.querySelector<HTMLProgressElement>('#test-progress')!.value = index;

  // 対象を非表示化
  document.querySelector<HTMLSpanElement>('#left-show-box')!.style.display = 'none';
  document.querySelector<HTMLSpanElement>('#right-show-box')!.style.display = 'none';

  // テスト終了か判定
  if (index === 10) {
    finishTestFunction();
    return;
  }

  // 次のテストを登録
  setDisplayFunction();
}

// テスト終了後に実行する関数
function finishTestFunction() {
  // クリックイベントの解除
  controller.abort();

  // 平均反応時間・ミス回数の出力
  const avgReactionTime = times.reduce((acc, cur) => acc + cur, 0) / times.length;
  document.querySelector('#avg-reaction-time')!.textContent = String(avgReactionTime);
  document.querySelector('#miss-count')!.textContent = String(missCount);

  // 反応時間の出力
  const reactionTimeElements = document.querySelectorAll('.reaction-time');
  reactionTimeElements.forEach((e, i) => {
    e.textContent = String(times[i]);
  });

  // 結果画面の表示
  document.querySelector<HTMLDivElement>('#test-display')!.classList.toggle('hide');
  document.querySelector<HTMLDivElement>('#result-display')!.classList.toggle('hide');
}

// リスタート用
document.querySelector<HTMLButtonElement>('#reatart')?.addEventListener('click', restart);
function restart() {
  // 画面の切り替え
  document.querySelector<HTMLDivElement>('#result-display')!.classList.toggle('hide');
  document.querySelector<HTMLDivElement>('#pre-display')!.classList.toggle('hide');
}
