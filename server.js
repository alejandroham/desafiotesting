const app = require("./index");

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`SERVER ON en puerto ${PORT}, http://localhost:${PORT}`);
});