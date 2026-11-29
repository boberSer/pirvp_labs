const workers = [];

const formData = (i = '') => {
    let fio = prompt(`Введите ФИО ${i !== '' ? i + 1 : 'нового'} рабочего`);
    let age = Number(prompt(`Введите возраст ${i !== '' ? i + 1 : 'нового'} рабочего`));
    let bornDate = prompt(`Введите дату рождения ${i !== '' ? i + 1 : 'нового'} рабочего`);
    let workHours = Number(prompt(`Введите количество рабочих часов ${i !== '' ? i + 1 : 'нового'} рабочего`));
    let isBoss = confirm(`Является ли рабочий боссом? ${i !== '' ? i + 1 : 'нового'} рабочий`);

    return {fio, age, bornDate, workHours, isBoss}
}

const formArray = () => {
    let input = prompt('Сколько рабочих необходимо');
    const countWorkers = Number(input);
    if (isNaN(countWorkers) || countWorkers < 0) {
        return null
    }
    for (let i = 0; i < countWorkers; i++) {
        let data = formData(i);
        workers.push(data)
    }
    render()
}

setTimeout(() => {
    formArray();
}, 1500)

const div = document.getElementById('div');
div.classList.add('workers');

const renderWorker = (worker) => {
    return `
        <div class="worker">
            <h2>ФИО: ${worker.fio}</h2>
            <p>Возраст: ${worker.age}</p>
            <p>Дата рождения: ${worker.bornDate}</p>
            <p>Часы работы: ${worker.workHours}</p>
            <p>Руководитель: ${worker.isBoss ? 'Да' : 'Нет'}</p>
        </div>
    `
}

const render = (list = workers) => {
    if (list.length !== 0) {
        div.innerHTML = list.map(renderWorker).join('');
    } else {
        div.innerText = 'Рабочих пока нет'
    }
}

render()

const addWorker = () => {
    const data = formData()
    workers.push(data)
    render()
}

const searchInput = document.getElementById('search');

searchInput.addEventListener('input', () => {
    search(searchInput.value);
})

const search = (input) => {
    const query = input.trim().toLowerCase();

    if (!query) {
        render(workers);
        return
    }

    const filtered = workers.filter(worker => worker.fio.toLowerCase().includes(query));

    render(filtered);
}

const sortByHours = () => {
    const newWorkers = [...workers].sort((a, b) => b.workHours - a.workHours);
    console.log('sorted by hours')
    render(newWorkers);
}

const sortByFio = () => {
    const newWorkers =[...workers].sort((a, b) => a.fio.toLowerCase().localeCompare(b.fio.toLowerCase()));
    console.log('sorted by fio')
    render(newWorkers);
}