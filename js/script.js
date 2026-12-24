var task = document.getElementById('task')
var add = document.getElementById('add')
var list = document.getElementById('list')

var urgent = document.getElementById('yes')

var all = document.getElementById('all')
var active = document.getElementById('active')
var completed = document.getElementById('completed')

var deleteCompleted = document.getElementById('deleteCompleted')

var total = document.getElementById('total')
var remaining = document.getElementById('remaining')
var done = document.getElementById('done')

add.addEventListener('click', addtask, false)

function addtask() {

    if (task.value != '') {

        var t = document.createElement('h3')

        var check = document.createElement('input')
        check.type = 'checkbox'

        var text = document.createElement('span')
        text.appendChild(document.createTextNode(task.value))

        t.appendChild(check)
        t.appendChild(text)

        if (urgent.checked) {
            t.style.color = 'brown'
        }

        check.addEventListener('change', function() {

            if (check.checked) {
                text.style.textDecoration = 'line-through'
            } else {
                text.style.textDecoration = 'none'
            }

            updateStats()

        }, false)

        t.addEventListener('dblclick', function() {
            list.removeChild(t)
            updateStats()
        }, false)

        list.appendChild(t)

        task.value = ''

        document.getElementById('no').checked = true

        updateStats()
    }
}




function updateStats() {

    var tasks = list.children

    var totalTasks = tasks.length
    var completedTasks = 0

    for (var i = 0; i < tasks.length; i++) {

        var check = tasks[i].querySelector('input')

        if (check.checked) {
            completedTasks++
        }
    }

    total.innerHTML = totalTasks
    done.innerHTML = completedTasks
    remaining.innerHTML = totalTasks - completedTasks
}




all.addEventListener('click', function() {

    for (var i = 0; i < list.children.length; i++) {
        list.children[i].style.display = 'flex'
    }

}, false)




active.addEventListener('click', function() {

    for (var i = 0; i < list.children.length; i++) {

        var check = list.children[i].querySelector('input')

        if (check.checked) {
            list.children[i].style.display = 'none'
        } else {
            list.children[i].style.display = 'flex'
        }
    }

}, false)




completed.addEventListener('click', function() {

    for (var i = 0; i < list.children.length; i++) {

        var check = list.children[i].querySelector('input')

        if (check.checked) {
            list.children[i].style.display = 'flex'
        } else {
            list.children[i].style.display = 'none'
        }
    }

}, false)



deleteCompleted.addEventListener('click', function() {

    var tasks = list.children

    for (var i = tasks.length - 1; i >= 0; i--) {

        var check = tasks[i].querySelector('input')

        if (check.checked) {
            list.removeChild(tasks[i])
        }
    }

    updateStats()

}, false)