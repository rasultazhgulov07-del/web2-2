function getInfo(req, res) {
  res.json({
    data: {
      fullName: 'Rassul Tazhgulov',
      group: 'SE-2533',
      variant: 0,
      resource: 'tasks',
      endpoints: [
        'GET /',
        'GET /api/tasks?status=<todo|in-progress|done>',
        'GET /api/tasks/:id',
        'POST /api/tasks',
        'PUT /api/tasks/:id',
        'PATCH /api/tasks/:id',
        'DELETE /api/tasks/:id',
      ],
    },
  });
}

module.exports = { getInfo };
