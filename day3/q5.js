// 문제 5. 커피 만들기 비동기 처리

function makeCoffee(menu, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (menu === "") {
        // 주문 실패
        reject(new Error("메뉴를 선택해 주세요"));
      } else {
        // 주문 성공
        resolve(`${menu} 완성`);
      }
    }, ms);
  });
}

// 1) "커피 주문 시작"을 출력하세요.
async function main() {
  console.log("커피 주문 시작");
  try {
    // await: Promise가 끝날 때까지 이 함수 안에서 기다렸다가 resolve 값을 꺼낸다
    const coffee1 = await makeCoffee("아메리카노", 1000);
    console.log(coffee1); // 아메리카노 완성 (1초 뒤)

    const coffee2 = await makeCoffee("카페라떼", 1500);
    console.log(coffee2); // 카페라떼 완성 (그로부터 1.5초 뒤)

    // reject되면 await 줄에서 오류가 던져진 것처럼 바로 catch로 점프
    const coffee3 = await makeCoffee("", 500);
    console.log(coffee3); // 실행되지 않음 에러(catch)
  } catch (error) {
    console.log("주문 실패:", error.message);
  }
}

main();

// 도전 과제: fetch
async function getTodo() {
  const url = "https://jsonplaceholder.typicode.com/todos/1";
  const response = await fetch(url); // 응답이 올 때까지 기다림
  const todo = await response.json(); // 본문(JSON 글자)을 객체로 바꾸는 것도 비동기
  console.log(todo.title, todo.completed);
}
getTodo();
