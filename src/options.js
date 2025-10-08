// This is filler option with dummy values
// Heuristic function before GPT API Calls

function heuristicEstimate(assignment) {
    const title = assignment.title.toLowerCase();
    if (title.includes("quiz")) return 0.5;
    if (title.includes("discussion")) return 1;
    if (title.includes("project") || title.includes("paper")) return 3;
    // In future versions can use data from assignment.description
    // In future future versions can use data from Course, Calendar, your Grades, patterns, etc.
    return 1; // default
}
