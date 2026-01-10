const pool = require("../config/postgres");

const createInterest = async (req, res) => {
  try {
    const userId = req.user.id;
    const { materialId } = req.body;

    if (!materialId) {
      return res.status(400).json({ message: "materialId requerido" });
    }

    await pool.query(
      "INSERT INTO interests (user_id, material_id) VALUES ($1, $2)",
      [userId, materialId]
    );

    res.status(201).json({ message: "Interés guardado" });
  } catch (error) {
    console.error("ERROR CREATE INTEREST:", error);
    res.status(500).json({ message: "Error al guardar interés" });
  }
};

module.exports = { createInterest };
