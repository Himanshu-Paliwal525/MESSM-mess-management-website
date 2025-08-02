const { client } = require("../elasticsearch");
const Mess = require("../Model/MessSchema");

async function fetchMessData(req, res) {
    const page = parseInt(req.query.page) || 1;
    const filter = req.query.filter;

    let queryCondition = {};

    // Convert Elasticsearch queries to Mongoose/MongoDB
    if (filter === "nonveg") {
        queryCondition = { nonveg: true };
    } else if (filter === "Budget Friendly") {
        queryCondition = { price: { $lt: 4000 } };
    } else if (filter === "Premium Meals") {
        queryCondition = { price: { $gt: 8000 } };
    }

    try {
        const allMesses = await Mess.find(queryCondition)
            .skip((page - 1) * 15)
            .limit(15);

        const counts = await Mess.countDocuments(queryCondition);
        res.json({ hits: allMesses, total: counts });
    } catch (error) {
        console.error("Error fetching mess data:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

async function fetchMessDetails(req, res) {
    const id = req.params.id;
    try {
        const messData = await Mess.findOne({ id: Number(id) });
        res.json(messData);
    } catch (error) {
        console.error("Error fetching mess details:", error);
        res.status(500).json({ error: "Error fetching mess details" });
    }
}

module.exports = { fetchMessData, fetchMessDetails };
