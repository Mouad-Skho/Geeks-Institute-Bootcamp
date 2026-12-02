const form = document.getElementById("libform");
const storySpan = document.getElementById("story");
const shuffleButton = document.getElementById("shuffle-button");

const storyTemplates = [
    (n, adj, p, v, pl) => `${p} once saw a ${adj} ${n} trying to ${v} in ${pl}.`,
    (n, adj, p, v, pl) => `In ${pl}, a ${adj} ${n} asked ${p} to come and ${v} together.`,
    (n, adj, p, v, pl) => `${p} was amazed by how ${adj} the ${n} looked while it began to ${v} near ${pl}.`
];

let savedValues = null;
let lastTemplate = -1;

function buildStory(values, templateIndex) {
    const [noun, adjective, person, verb, place] = values;
    return storyTemplates[templateIndex](noun, adjective, person, verb, place);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const values = [
        document.getElementById("noun").value.trim(),
        document.getElementById("adjective").value.trim(),
        document.getElementById("person").value.trim(),
        document.getElementById("verb").value.trim(),
        document.getElementById("place").value.trim()
    ];

    if (values.some(value => value === "")) {
        alert("Please fill in all the fields!");
        return;
    }

    savedValues = values;
    storySpan.textContent = buildStory(values, 0);
});
shuffleButton.addEventListener( "click" , function ( ) { if (!savedValues) { alert ( "Please generate a story first!" ); return ;
    } let index; do {
        index = Math.floor(Math.random() * storyTemplates.length);
    } while (index === lastTemplate && storyTemplates.length > 1 );

    lastTemplate = index;
    storySpan.textContent = buildStory (savedValues, index);
});