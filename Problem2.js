const fs = require("fs");

function loadCSV(path) {
  const data = fs.readFileSync(path, "utf8").trim().split("\n");
  const headers = data[0].split(",").map(h => h.trim());

  return data.slice(1).map(row => {
    const values = row.split(",").map(v => v.trim());
    const obj = {};

    headers.forEach((h, i) => {
      obj[h] = values[i] || "";
    });

    return obj;
  });
}

function loadPredictionData(path) {
  return loadCSV(path).map(row => ({
    suit: row["Card Suit"],
    animal: row["Animal Name"],
    fruit: row["Fruit"],
    result: String(row["Result"]).toLowerCase() === "true"
  }));
}

function probabilityToBeatBoss(suit, animal, fruit) {
  const rows = loadPredictionData("prediction.csv");

  function winRate(column, value) {
    const filtered = rows.filter(r => r[column] === value);
    const wins = filtered.filter(r => r.result).length;

    return wins / filtered.length;
  }

  const suitProb = winRate("suit", suit);
  const animalProb = winRate("animal", animal);
  const fruitProb = winRate("fruit", fruit);

  const finalProbability = (suitProb + animalProb + fruitProb) / 3;

  return (finalProbability * 100).toFixed(1) + "%";
}

console.log(probabilityToBeatBoss("Heartssss", "Lion", "Mango"));

