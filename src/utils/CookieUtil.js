// /**
//  * 쿠키를 저장
//  * @param {*} name  쿠키 이름
//  * @param {*} value 쿠키에 저장 할 값
//  * @param {*} day   쿠키 저장 일자
//  */
// function setCookie(name, value, day) {
//     var date = new Date();
//     date.setTime(date.getTime() + day * 24 * 60 * 60 * 1000);
//     document.cookie =
//         name + '=' + value + ';expires=' + date.toUTCString() + ';path=/';
// }

// /**
//  * 쿠키를 불러옮
//  * @param {*} name 쿠키 이름
//  * @returns
//  */
// function getCookie(name) {
//     var value = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
//     return value ? value[2] : null;
// }

// /**
//  * 쿠키를 삭제
//  * @param {*} name 쿠키 이름
//  */
// function deleteCookie(name) {
//     setCookie(name, null, 0);
// }

// export { setCookie, getCookie, deleteCookie };

'use client';

import {
    setCookie as nextSetCookie,
    getCookie as nextGetCookie,
    deleteCookie as nextDeleteCookie,
} from 'cookies-next';

function getCookie(key) {
    return nextGetCookie(key);
}

function setCookie(key, value, day) {
    let maxAge = 60 * 60 * 24 * day;
    nextSetCookie(key, value, { maxAge: maxAge });
}

function deleteCookie(key) {
    nextDeleteCookie(key);
}

export { getCookie, setCookie, deleteCookie };
