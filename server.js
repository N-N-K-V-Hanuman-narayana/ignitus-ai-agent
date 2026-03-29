const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/decision", (req, res) => {
    const { constraints } = req.body;

    let options = [
        {
            name: "Placements",
            pros: ["fast income", "high demand"],
            cons: ["competition"],
            score: 0,
            status: "active"
        },
        {
            name: "GATE",
            pros: ["PSU jobs", "deep knowledge"],
            cons: ["long preparation"],
            score: 0,
            status: "active"
        },
        {
            name: "MS Abroad",
            pros: ["global exposure"],
            cons: ["expensive"],
            score: 0,
            status: "active"
        }
    ];

    options.forEach(option => {
        option.score += option.pros.length * 2;
        option.score -= option.cons.length * 1.5;

        if (constraints.budget === "low" && option.name === "MS Abroad") {
            option.status = "eliminated";
            option.reason = "High cost";
        }

        if (constraints.budget === "high" && option.name === "MS Abroad") {
            option.score += 5;
        }

        if (constraints.time < 12 && option.name === "GATE") {
            option.score -= 5;
        }

        if (constraints.time > 18 && option.name === "GATE") {
            option.score += 3;
        }

        if (constraints.time < 6 && option.name === "Placements") {
            option.score += 3;
        }
    });

    let validOptions = options.filter(o => o.status !== "eliminated");

    let best = validOptions.reduce((max, curr) =>
        curr.score > max.score ? curr : max
    );

    best.status = "selected";

    let reason = "";

    if (best.name === "Placements") {
        reason = "Best for short time and quick job opportunities.";
    } else if (best.name === "GATE") {
        reason = "Suitable for long-term preparation and PSU opportunities.";
    } else if (best.name === "MS Abroad") {
        reason = "Best for high budget and global exposure.";
    }

    res.json({
        finalDecision: best.name,
        reason: reason,
        options: options
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});