const aiService = require("../services/ai.service")


module.exports.getReview = async (req, res) => {

    const code = req.body.code;

    if (!code) {
        return res.status(400).send("Prompt is required");
    }

     try {
        const review = await aiService(code);
        res.json({ review });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "AI service failed" });
    }
/*
    const response = await aiService(code);


    res.send(response);
    */

}