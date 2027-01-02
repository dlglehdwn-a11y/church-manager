/* 2027 유초등부 겨울 나들이 — 공용 설정 (신청 페이지 · 임원 대시보드) */
(function () {
  var FB = {
    apiKey: "AIzaSyCC6fBPU1WdT8QRbF0KrZ5W8bfRob1Ayzc",
    authDomain: "church-manager-56f17.firebaseapp.com",
    databaseURL: "https://church-manager-56f17-default-rtdb.firebaseio.com",
    projectId: "church-manager-56f17",
    storageBucket: "church-manager-56f17.firebasestorage.app",
    messagingSenderId: "285882206638",
    appId: "1:285882206638:web:44a41870a73886b63ba03f"
  };

  var PLANS = {
    "16": {
      key: "16",
      tag: "16일안",
      dateFull: "2027년 1월 16일 (토)",
      dateShort: "1월 16일 (토)",
      deadline: "1월 10일 (주일)",
      deadlineShort: "1월 10일(주일)"
    },
    "23": {
      key: "23",
      tag: "23일안",
      dateFull: "2027년 1월 23일 (토)",
      dateShort: "1월 23일 (토)",
      deadline: "1월 17일 (주일)",
      deadlineShort: "1월 17일(주일)"
    }
  };

  window.WO = {
    FB: FB,
    PLANS: PLANS,
    NS: "winterOuting/2027",
    ACCOUNT: {
      bank: "카카오뱅크",
      number: "3333-23-9403831",
      holder: "장유림",
      amount: 10000,
      feeText: "1인 10,000원"
    },
    CONTACTS: [
      { name: "서동주 목사", tel: "010-6558-8611" },
      { name: "부장 이종희", tel: "010-5663-7374" }
    ],
    EVENT: {
      title: "2027 금천중앙교회 유초등부 겨울 나들이",
      place: "천안 상록리조트 씽씽 눈썰매장",
      addr: "충남 천안시 동남구 수신면 수신로 576",
      tel: "041-560-9114",
      depart: "09:00 교회 출발",
      return: "16:00 리조트 출발"
    }
  };
})();
