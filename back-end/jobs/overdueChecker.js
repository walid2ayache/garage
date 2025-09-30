const cron = require("node-cron");
const Reparation = require("../models/Reparation.model");

// Runs every hour (you can change "0 * * * *" to another interval)
cron.schedule("0 * * * *", async () => {
  console.log("[CRON] Checking overdue reparations...");
  try {
    const reparations = await Reparation.find({ etat: "en_cours" });

    for (const rep of reparations) {
      const deadline = new Date(rep.dateDebut);
      deadline.setDate(deadline.getDate() + rep.delai);

      if (new Date() > deadline) {
        console.log(`⚠️ Reparation ${rep._id} is overdue!`);

        // Here: send notification to admin
        // Example: save to a "notifications" collection or send email
      }
    }
  } catch (err) {
    console.error("Error checking overdue reparations:", err.message);
  }
});
