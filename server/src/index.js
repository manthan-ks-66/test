import app from "./app.js";
import connect from "./db/dbConnection.js";

const port = Number(process.env.PORT || process.env.PORT_NO || 3000);

connect()
  .then(() => {
    app.listen(port, "0.0.0.0", () => {
      console.log(`server is running on port no. ${port}`);
    });
  })
  .catch((error) => console.log(error.message));
