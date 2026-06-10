const allInf = { store: [] };

function AddUs(name, job, num) {
    return { name, job, num };
}

const nameInput = document.getElementById('name');
const jobInput = document.getElementById('job');
const numInput = document.getElementById('num');
const addBtn = document.getElementById('addBtn');
const clear = document.getElementById('clear');
const out = document.getElementById('out');

function validateForm() {
    const nameVal = nameInput.value.trim();
    const jobVal = jobInput.value.trim();
    const numVal = numInput.value.trim();
    const letterRegExp = /^[A-ZА-ЯЁa-zа-яё\s-]+$/i;
    const numberRegExp = /^\d+$/;

    if (nameVal === '') {
        alert("Поле Имя не должно быть пустым!");
        return false;
    }
    if (!letterRegExp.test(nameVal)) {
        alert("Поле Имя должно содержать только буквы!");
        return false;
    }

    if (jobVal === '') {
        alert("Поле Работа не должно быть пустым!");
        return false;
    }
    if (!letterRegExp.test(jobVal)) {
        alert("Поле Работа должно содержать только буквы!");
        return false;
    }

    if (numVal === '') {
        alert("Поле Номер не должно быть пустым!");
        return false;
    }
    if (!numberRegExp.test(numVal)) {
        alert("Поле Номер должно содержать только цифры!");
        return false;
    }

    return true;
}

function render() {
    out.innerHTML = allInf.store.map(u => `<p>${u.name} | ${u.job} | ${u.num}</p>`).join('');
}

function toggleClearBtn(inputElement) {
    const btn = inputElement.nextElementSibling;
    if (inputElement.value.length > 0) {
        btn.style.display = 'block';
    } else {
        btn.style.display = 'none';
    }
}

function hideAllClearBtns() {
    document.querySelectorAll('.clear-input-btn').forEach(btn => btn.style.display = 'none');
}

[nameInput, jobInput, numInput].forEach(input => {
    input.addEventListener('input', () => toggleClearBtn(input));
});

document.querySelectorAll('.clear-input-btn').forEach(btn => {
    btn.addEventListener('click', (event) => {
        const targetId = event.target.getAttribute('data-target');
        const input = document.getElementById(targetId);
        input.value = '';
        event.target.style.display = 'none';
        input.focus();
    });
});

addBtn.addEventListener('click', () => {
    if (!validateForm()) {
        return;
    }

    allInf.store.push(AddUs(nameInput.value.trim(), jobInput.value.trim(), numInput.value.trim()));
    render();

    nameInput.value = '';
    jobInput.value = '';
    numInput.value = '';
    hideAllClearBtns();
});

clear.addEventListener("click", () => {
    allInf.store.pop(); 

    nameInput.value = '';
    jobInput.value = '';
    numInput.value = '';
    hideAllClearBtns();
    
    render(); 
});
