// テスト用に使用する変数
const times: number[] = [];
let index: number;
let display_flag: boolean;
let startTime: number;
let missCount: number;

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

  // 反応を設定
  document.querySelector('body')?.addEventListener('click', reactionFunction);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      reactionFunction();
    }
  });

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
    return;
  }

  // 結果を記録・進捗を表示
  times[index] = performance.now() - startTime;
  display_flag = !display_flag;
  index++;
  document.querySelector<HTMLProgressElement>('#test-progress')!.value = index;

  // テスト終了か判定
  if (index === 10) {
    finishTestFunction();
    return;
  }

  // 対象を非表示化
  document.querySelector<HTMLSpanElement>('#true-show-box')!.style.display = 'none';

  // 次のテストを登録
  setDisplayFunction();
}

// テスト終了後に実行する関数
function finishTestFunction() {
  console.log(times);
  console.log(missCount);

  // 結果画面の表示
  document.querySelector<HTMLDivElement>('#test-display')!.classList.toggle('hide');
  document.querySelector<HTMLDivElement>('#result-display')!.classList.toggle('hide');
}
