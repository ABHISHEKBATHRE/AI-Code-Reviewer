const generateContent = require("../services/ai.service");

const getresponse = async (req, res) => {
  try {
    const code = req.body.code;

    if (!code) {
      return res.status(400).send("Prompt is required.");
    }

    const response = await generateContent(code);
    res.status(200).send(response);

  } catch (error) {
    console.error("Error in getresponse:", error);
    res.status(500).send("Something went wrong!");
  }
};

module.exports = getresponse;
