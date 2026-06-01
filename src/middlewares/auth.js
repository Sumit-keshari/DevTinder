const adminauth = (req, res, next) => {
  const token = 'xyz';
  const islogindata = token === 'xyz';
  if (!islogindata) {
    res.status(401).send('Unauthorized');
  } else {
    next();
  }
};

module.exports = {adminauth};
