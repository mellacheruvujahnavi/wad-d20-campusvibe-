// Supplied. Every stubbed route replies 501 until its owner writes it,
// so Postman and the self-check tell you exactly what is still to do.
module.exports = function notBuilt(owner, route) {
  return function (req, res) {
    res.status(501).json({ message: owner + ": not built yet — " + route });
  };
};
