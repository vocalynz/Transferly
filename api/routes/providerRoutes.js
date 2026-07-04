const express = require('express');

const {
  createProviderInvoiceController,
  createProviderPayoutController,
  getProviderActivityController,
  getProviderBalanceController,
  getProviderController,
  getProviderCurrencyExchangeController,
  getProviderDashboardController,
  getProviderDeveloperController,
  getProviderDisputesController,
  getProviderHealthController,
  getProviderLaneController,
  getProviderOrdersController,
  getProviderPaymentsController,
  getProviderReadinessController,
  getProviderSettingsController,
  getProviderStatusController,
  getProviderSubscriptionsController,
  getProviderTokensController,
  getProviderTransactionsController,
  getProviderWebhooksController,
  listProviderReadinessController,
  listProviderInvoicesController,
  listProviderLanesController,
  listProviderPayoutsController,
  preflightProviderActionController,
  listProvidersController,
  previewProviderInvoiceController,
  previewProviderPayoutController
} = require('../controllers/providerController');
const { asyncHandler } = require('../middleware/asyncHandler');
const { requireUserAuthIfConfigured } = require('../middleware/authenticateRequest');
const { requireIdempotencyKey } = require('../middleware/requireIdempotencyKey');

const router = express.Router();

router.get('/', requireUserAuthIfConfigured, asyncHandler(listProvidersController));
router.get('/readiness', requireUserAuthIfConfigured, asyncHandler(listProviderReadinessController));
router.get('/:provider', requireUserAuthIfConfigured, asyncHandler(getProviderController));
router.get('/:provider/readiness', requireUserAuthIfConfigured, asyncHandler(getProviderReadinessController));
router.get('/:provider/health', requireUserAuthIfConfigured, asyncHandler(getProviderHealthController));
router.get('/:provider/status', requireUserAuthIfConfigured, asyncHandler(getProviderStatusController));
router.get('/:provider/dashboard', requireUserAuthIfConfigured, asyncHandler(getProviderDashboardController));
router.get('/:provider/actions/:operation/preflight', requireUserAuthIfConfigured, asyncHandler(preflightProviderActionController));
router.get('/:provider/lanes', requireUserAuthIfConfigured, asyncHandler(listProviderLanesController));
router.get('/:provider/lanes/:laneId', requireUserAuthIfConfigured, asyncHandler(getProviderLaneController));
router.get('/:provider/invoices', requireUserAuthIfConfigured, asyncHandler(listProviderInvoicesController));
router.post('/:provider/invoices/preview', requireUserAuthIfConfigured, asyncHandler(previewProviderInvoiceController));
router.post('/:provider/invoices', requireUserAuthIfConfigured, asyncHandler(createProviderInvoiceController));
router.get('/:provider/payouts', requireUserAuthIfConfigured, asyncHandler(listProviderPayoutsController));
router.post('/:provider/payouts/preview', requireUserAuthIfConfigured, asyncHandler(previewProviderPayoutController));
router.post(
  '/:provider/payouts',
  requireUserAuthIfConfigured,
  requireIdempotencyKey,
  asyncHandler(createProviderPayoutController)
);
router.get('/:provider/payments', requireUserAuthIfConfigured, asyncHandler(getProviderPaymentsController));
router.get('/:provider/orders', requireUserAuthIfConfigured, asyncHandler(getProviderOrdersController));
router.get('/:provider/transactions', requireUserAuthIfConfigured, asyncHandler(getProviderTransactionsController));
router.get('/:provider/webhooks', requireUserAuthIfConfigured, asyncHandler(getProviderWebhooksController));
router.get('/:provider/disputes', requireUserAuthIfConfigured, asyncHandler(getProviderDisputesController));
router.get('/:provider/subscriptions', requireUserAuthIfConfigured, asyncHandler(getProviderSubscriptionsController));
router.get('/:provider/tokens', requireUserAuthIfConfigured, asyncHandler(getProviderTokensController));
router.get('/:provider/currency-exchange', requireUserAuthIfConfigured, asyncHandler(getProviderCurrencyExchangeController));
router.get('/:provider/developer', requireUserAuthIfConfigured, asyncHandler(getProviderDeveloperController));
router.get('/:provider/settings', requireUserAuthIfConfigured, asyncHandler(getProviderSettingsController));
router.get('/:provider/balance', requireUserAuthIfConfigured, asyncHandler(getProviderBalanceController));
router.get('/:provider/activity', requireUserAuthIfConfigured, asyncHandler(getProviderActivityController));

module.exports = {
  providerRoutes: router
};
