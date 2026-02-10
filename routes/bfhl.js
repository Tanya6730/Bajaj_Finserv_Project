const express = require("express");
const router = express.Router();

const { getFibonacci, getPrimes, getLCM, getHCF } = require("../utils/math");
const { askAI } = require("../utils/ai");

const EMAIL = "tanya1533.be23@chitkarauniversity.edu.in";

router.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

router.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input"
      });
    }

    let data;

   if (body.fibonacci !== undefined) {
   if (!Number.isInteger(body.fibonacci) || body.fibonacci < 0) {
    return res.status(400).json({
      is_success: false,
      message: "Invalid fibonacci input"
     });
    }
  data = getFibonacci(body.fibonacci);
    }


    else if (body.prime !== undefined) {
      data = getPrimes(body.prime);
    } 


   else if (body.lcm !== undefined) {
   if (
    !Array.isArray(body.lcm) ||
    body.lcm.length === 0 ||
    body.lcm.some(num => typeof num !== "number" || num === 0)
    ) {
    return res.status(400).json({
      is_success: false,
      message: "Invalid lcm input"
    });
   }

  data = getLCM(body.lcm);
   }


    else if (body.hcf !== undefined) {
      data = getHCF(body.hcf);
    } 
    else if (body.AI !== undefined) {
      data = await askAI(body.AI);
    } 
    else {
      return res.status(400).json({ is_success: false });
    }

    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: data
    });

  } catch (err) {
  console.error("ERROR:", err.response?.data || err.message);

  res.status(500).json({
    is_success: false,
    message: "Server error"
  });
}

});

module.exports = router;
