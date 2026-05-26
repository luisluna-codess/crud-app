const paginateMiddleware = (req, res, next) => {
  const { page = null, pageSize = null } = req.body;
  const maxPageSize = process.env.PAGINATION_MAX_LIMIT || 5000;
  const pagination = {};

  if (!page) {
    pagination.page = 1;
  } else if (page < 1) {
    return res.status(400).json({ data: null, errors: 'Valor de página no válido' });
  } else {
    pagination.page = page;
  }

  if (!pageSize) {
    pagination.pageSize = 500;
  } else if (pageSize < 1) {
    return res.status(400).json({ data: null, errors: 'Valor de tamaño de página no válido' });
  } else if (pageSize > maxPageSize) {
    return res.status(400).json({ data: null, errors: 'Tamaño de página demasiado grande' });
  } else {
    pagination.pageSize = pageSize;
  }

  req.pagination = pagination;
  next();
};

module.exports = paginateMiddleware;
