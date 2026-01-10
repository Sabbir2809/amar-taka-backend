/**
 * @swagger
 * tags:
 *   name: Analytics
 *   description: Transaction management endpoints
 */

/**
 * @swagger
 * /analytics/category-wise-income:
 *   get:
 *     summary: Get category-wise income overview
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     description: Returns total income grouped by category for the authenticated user. Optionally, filter by year and month.
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *           example: 2025
 *         description: Year to filter results. Defaults to current year if not provided.
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 8
 *         description: Month to filter results (1-12). Defaults to current month if not provided.
 *     responses:
 *       200:
 *         description: Category-wise income fetched successfully
 */

/**
 * @swagger
 * /analytics/category-wise-expense:
 *   get:
 *     summary: Get category-wise expense overview
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     description: Returns total expense grouped by category for the authenticated user. Optionally, filter by year and month.
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *           example: 2025
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 8
 *     responses:
 *       200:
 *         description: Category-wise expense fetched successfully
 */

/**
 * @swagger
 * /analytics/expense-flow:
 *   get:
 *     summary: Get daily expense flow
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     description: Returns daily aggregated expense amounts for the authenticated user, sorted by date ascending. Optionally, filter by year and month.
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *           example: 2025
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 8
 *     responses:
 *       200:
 *         description: Expense flow fetched successfully
 */

/**
 * @swagger
 * /analytics/income-flow:
 *   get:
 *     summary: Get daily income flow
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     description: Returns daily aggregated income amounts for the authenticated user, sorted by date ascending. Optionally, filter by year and month.
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *           example: 2025
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 8
 *     responses:
 *       200:
 *         description: Income flow fetched successfully
 */

/**
 * @swagger
 * /analytics:
 *   get:
 *     summary: Get account analysis
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     description: Returns total income, expense, transfer, and net balance per account for the authenticated user. Optionally, filter by year and month.
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *           example: 2025
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 8
 *     responses:
 *       200:
 *         description: Account analysis fetched successfully
 */

/**
 * @swagger
 * /analytics/summary/monthly:
 *   get:
 *     summary: Get monthly transaction summary
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     description: >
 *       Retrieves the monthly summary of transactions (income, expense, transfer, and balance)
 *       for the authenticated user.
 *       If `year` and `month` are not provided, the current month and year are used.
 *       Always returns a single object for the requested month.
 *     parameters:
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *           example: 2025
 *         description: Year for which to get the summary. Defaults to the current year.
 *       - in: query
 *         name: month
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *           example: 8
 *         description: Month for which to get the summary (1-12). Defaults to the current month.
 *     responses:
 *       200:
 *         description: Monthly summary fetched successfully.
 *       401:
 *         description: Unauthorized - missing or invalid token.
 *       500:
 *         description: Internal server error.
 */
