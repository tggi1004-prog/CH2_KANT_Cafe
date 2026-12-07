// 문제 2. 수량 버튼과 글자 수 세기

// 1) 가격 PRICE = 4500과 수량 qty = 0을 선언하세요.
// 바뀌면 let, 안바뀌면 const (처음에 지정)
const PRICE = 4500;
let qty = 0;

// const로 사용할것들 미리 지정

// 2) 화면의 수량(#qty)과 합계(#total)를 바꾸는 render() 함수를 만드세요.
// 합계는 toLocaleString("ko-KR")로 쉼표를 넣어 9,000원처럼 표시합니다.
const qtyEl = document.querySelector("#qty");
const totalEl = document.querySelector("#total");
function render() {
  qtyEl.textContent = qty;
  // toLocaleString("ko-KR"); 오류원인
  totalEl.textContent = `${(PRICE * qty).toLocaleString("ko-KR")}원`;
}
// render(): 상태(qty)를 화면에 그대로 옮겨 적는 함수

// 3) + 버튼을 누르면 수량을 1 늘리고 render()를 호출한 뒤,
// 콘솔에 event.target.id와 수량을 출력하세요.
const plusBtn = document.querySelector("#plus");
plusBtn.addEventListener("click", (event) => {
  qty += 1;
  render();
  console.log(event.target.id, qty); // plus 1
});

// 4) - 버튼도 같은 방식으로 만드세요. 단, 수량이 0이면 아무것도 하지 않고
// return합니다. 이때는 콘솔에도 출력하지 않습니다.
const minusBtn = document.querySelector("#minus");
minusBtn.addEventListener("click", (event) => {
  if (qty === 0) return;
  qty -= 1;
  render();
  console.log(event.target.id, qty); // minus 2
});

// 5) 요청사항을 입력할 때마다 #req-len에 현재 글자 수/30을 표시하세요.
const requestEl = document.querySelector("#request");
const reqLenEl = document.querySelector("#req-len");

requestEl.addEventListener("input", () => {
  const len = requestEl.value.length;
  reqLenEl.textContent = `${len}/30`;
  // 6) 글자 수가 25 이상이면 #req-len에 warn 클래스를 붙이고, 25 미만이면 떼세요.
  // 두 번째 인자가 true면 붙이고, false면 뗀다 → if/else를 한 줄로
  reqLenEl.classList.toggle("warn", len >= 25);
});

// Debug Console 확인 완료 이상무
