const express = require('express');
const router = express.Router();
const {
  createPermission, getAllPermissions,
  updatePermission, deletePermission
} = require('../controller/permission');
const { checkAuth } = require('../middleware/checkauth');
const checkPermission = require('../middleware/checkPermission');

router.post('/',      checkAuth, checkPermission('create_permission'), createPermission);
router.get('/',       checkAuth, checkPermission('view_permission'),   getAllPermissions);
router.put('/:id',    checkAuth, checkPermission('edit_permission'),   updatePermission);
router.delete('/:id', checkAuth, checkPermission('delete_permission'), deletePermission);

module.exports = router;