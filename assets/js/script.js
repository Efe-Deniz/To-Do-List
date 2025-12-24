'use strict';

const inputBox = document.querySelector('#input-box');
const listContainer = document.querySelector('#list-container');

const addTask = function () {
    if (inputBox.value === '') {
        alert('Mutlaka bir şeyler yazmalısınız!');
    } else {
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML = '\u00d7'; //span adlı DOM elemanının içine × (çarpı / kapatma işareti) koyuyor.
        li.appendChild(span);
    }
    inputBox.value = '';
    saveData();
};

listContainer.addEventListener(
    'click',
    function (e) {
        if (e.target.tagName === 'LI') {
            e.target.classList.toggle('checked');
            saveData();
        } else if (e.target.tagName === 'SPAN') {
            e.target.parentElement.remove();
            saveData();
        }
    },
    false,
);

const saveData = function () {
    localStorage.setItem('data', listContainer.innerHTML);
};
const showTask = function () {
    listContainer.innerHTML = localStorage.getItem('data');
};
showTask();
