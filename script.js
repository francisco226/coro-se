var events = [
    {
        date: "2026-12-19",
        time: "21h00",
        title: "Concerto de Natal",
        location: "Sé Catedral do Porto",
        entry: "Entrada livre",
        program: [
            "I Parte: repertório sacro de Advento",
            "II Parte: canções de Natal",
            "Intérpretes: Coro da Sé Catedral do Porto"
        ]
    },

];

var months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function localToday() {
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
}

function formatDate(event) {
    var parts = event.date.split("-");
    return {
        day: Number(parts[2]),
        month: months[Number(parts[1]) - 1],
        year: parts[0]
    };
}

function renderEvents(upcoming) {
    var today = localToday();
    var filteredEvents = events
        .filter(function (event) {
            return upcoming ? event.date >= today : event.date < today;
        })
        .sort(function (a, b) {
            return upcoming
                ? a.date.localeCompare(b.date)
                : b.date.localeCompare(a.date);
        });

    var list = document.getElementById("list");
    if (!filteredEvents.length) {
        list.innerHTML = '<p class="meta">Sem eventos nesta secção.</p>';
        return;
    }

    list.innerHTML = filteredEvents.map(function (event, index) {
        var date = formatDate(event);
        var programItems = event.program
            .map(function (item) {
                return "<li>" + item + "</li>";
            })
            .join("");

        return '<article class="ev">'
            + '<div class="row">'
            + '<div class="date"><b>' + date.day + '</b><span>' + date.month + ' ' + date.year + '</span></div>'
            + '<div><h3>' + event.title + '</h3>'
            + '<div class="meta">' + event.time + ' · ' + event.location + ' · ' + event.entry + '</div></div>'
            + '<button class="more" data-index="' + index + '" aria-expanded="false" aria-controls="program-' + index + '">Programa +</button>'
            + '</div>'
            + '<div class="prog" id="program-' + index + '"><ul>' + programItems + '</ul></div>'
            + '</article>';
    }).join("");

    list.querySelectorAll(".more").forEach(function (button) {
        button.onclick = function () {
            var program = document.getElementById("program-" + button.dataset.index);
            var isOpen = program.classList.toggle("open");
            button.setAttribute("aria-expanded", String(isOpen));
            button.textContent = isOpen ? "Fechar −" : "Programa +";
        };
    });
}

function selectTab(upcoming) {
    document.getElementById("tab-upcoming").setAttribute("aria-pressed", String(upcoming));
    document.getElementById("tab-archive").setAttribute("aria-pressed", String(!upcoming));
    renderEvents(upcoming);
}

document.getElementById("tab-upcoming").onclick = function () {
    selectTab(true);
};

document.getElementById("tab-archive").onclick = function () {
    selectTab(false);
};

selectTab(true);

var today = localToday();
var nextEvent = events
    .filter(function (event) {
        return event.date >= today;
    })
    .sort(function (a, b) {
        return a.date.localeCompare(b.date);
    })[0];

if (nextEvent) {
    var nextDate = formatDate(nextEvent);
    document.getElementById("featured-title").textContent = nextEvent.title;
    document.getElementById("featured-meta").textContent =
        nextDate.day + " " + nextDate.month + " " + nextDate.year
        + " · " + nextEvent.time + " · " + nextEvent.location;
}

var colors = ["#8b247a", "#ff0000", "#26a9e0", "#4c237e"];

function renderPeople(containerId, people) {
    document.getElementById(containerId).innerHTML = people.map(function (person, index) {
        return '<article class="card">'
            + '<div class="av" style="background:' + colors[index % colors.length] + '"></div>'
            + '<h3 style="margin:0 0 4px">' + person[0] + '</h3>'
            + '<p>' + person[1] + '</p>'
            + '</article>';
    }).join("");
}

renderPeople("direction-team", [
    ["[Nome]", "Direção"],
    ["[Nome]", "Coordenação"],
    ["[Nome]", "Secretariado"]
]);

renderPeople("artistic-team", [
    ["[Nome]", "Maestro / Direção artística"],
    ["[Nome]", "Organista"],
    ["[Nome]", "Preparação vocal"]
]);

var menuButton = document.getElementById("menu-button");
var navigation = document.getElementById("navigation");

menuButton.onclick = function () {
    var isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
};

navigation.querySelectorAll("a").forEach(function (link) {
    link.onclick = function () {
        navigation.classList.remove("open");
    };
});
