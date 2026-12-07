// 문제 4. 주문 데이터 안전하게 다루기 (node q4.js)

// ① try / catch / finally

function parseOrder(text) {
  // JSON 형식이 같으면 변환된 객체를 반환합니다.
  // 형식이 틀리면 catch에서 "주문 읽기 실패:"와 error.name을 출력하고 null을 반환합니다
  // error.name = 오류 종류(SyntaxError), error.message = 자세한 내용

  try {
    return JSON.parse(text);
  } catch (error) {
    console.log("주문 읽기 실패:", error.name);
    return null;
  } finally {
    // 성공하든 실패하든 finally에서 "주문 데이터 확인 끝"을 출력합니다
    console.log("주문 데이터 확인 끝");
  }
}

const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";

const order1 = parseOrder(text1);
const order2 = parseOrder(text2);

// ② ?. (옵셔널 체이닝)와 ?? (널 병합)
console.log(order1?.customer?.name ?? "비회원"); // 김칸트
console.log(order1?.customer?.phone ?? "연락처 없음");
console.log(order2?.menu ?? "주문 없음");

// ③ throw new Error
function usePoint(point, price) {
  if (price > point) {
    throw new Error("포인트가 부족합니다.");
  }
  return point - price;
}

try {
  console.log(`남은 포인트: ${usePoint(10000, 4500)}P`);
} catch (error) {
  console.log("결제 실패:", error.message);
}

try {
  console.log(`남은 포인트: ${usePoint(5500, 9000)}P`);
} catch (error) {
  console.log("결제 실패:", error.message);
}
