const morgan = require("morgan");
const Logger = require("./Logger");

const stream = {
    write: message => Logger.http(message),
};

const skip = () => process.env.NODE_ENV !== "development";

const morganMiddleware = morgan(
    ":method :url :status :res[content-length] - :response-time ms",
    { stream, skip }
);

module.exports = morganMiddleware;