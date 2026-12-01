// テスト用に使用する変数
const times: number[] = [];
let index: number;
let display_flag: boolean;
let startTime: number;
let missCount: number;
let controller: AbortController;

// テスト開始用
document.getElementById('test-start')?.addEventListener('click', testStart);
function testStart() {
  // 表示するものの設定
  const viewWord = document.querySelector<HTMLInputElement>('#view-word')!.value;
  if (viewWord === '') {
    return;
  }
  document.querySelector<HTMLSpanElement>('#true-show-box')!.textContent = viewWord;

  // テスト画面の表示
  document.querySelector<HTMLDivElement>('#pre-display')!.classList.toggle('hide');
  document.querySelector<HTMLDivElement>('#test-display')!.classList.toggle('hide');

  // 変数の初期化
  index = 0;
  missCount = 0;
  display_flag = false;
  controller = new AbortController();
  document.querySelector<HTMLProgressElement>('#test-progress')!.value = index;

  // 反応を設定
  document
    .querySelector('body')
    ?.addEventListener('pointerdown', reactionFunction, { signal: controller.signal });
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Enter') {
        reactionFunction();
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
    // 対象の表示
    display_flag = true;
    startTime = performance.now();
    document.querySelector<HTMLSpanElement>('#true-show-box')!.style.display = 'inline';
  }, interval);
}

// 反応後に実行する関数
function reactionFunction() {
  // 表示されているかチェック
  if (!display_flag) {
    missCount++;
    console.log('miss!');
    return;
  }

  // 結果を記録・進捗を表示
  times[index] = performance.now() - startTime;
  display_flag = !display_flag;
  index++;
  document.querySelector<HTMLProgressElement>('#test-progress')!.value = index;

  // 対象を非表示化
  document.querySelector<HTMLSpanElement>('#true-show-box')!.style.display = 'none';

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
