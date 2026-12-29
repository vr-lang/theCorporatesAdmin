import { Router } from 'express';
import { body, param } from 'express-validator';
import { createCollectionController } from '../controllers/crudControllerFactory.js';
import { requireAdmin } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/validate.js';

export function createCollectionRouter(Model, config) {
  const router = Router();
  const controller = createCollectionController(Model, config);

  const reorderValidators = [
    body().isArray({ min: 1 }).withMessage('Body must be a non-empty array of { id, order }.'),
    body('*.id').isMongoId().withMessage('Each item must have a valid id.'),
    body('*.order').isNumeric().withMessage('Each item must have a numeric order.'),
    handleValidationErrors,
  ];

  router.get('/', controller.listItems);

  router.patch('/reorder', requireAdmin, reorderValidators, controller.reorderItems);

  router.post(
    '/',
    requireAdmin,
    [...(config.createValidators || []), handleValidationErrors],
    controller.createItem,
  );

  router.put(
    '/:id',
    requireAdmin,
    [
      param('id').isMongoId().withMessage('Valid document id is required.'),
      ...(config.updateValidators || []),
      handleValidationErrors,
    ],
    controller.updateItem,
  );

  router.delete(
    '/:id',
    requireAdmin,
    [param('id').isMongoId().withMessage('Valid document id is required.'), handleValidationErrors],
    controller.deleteItem,
  );

  return router;
}
