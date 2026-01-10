/**
 * @swagger
 * tags:
 *   name: Accounts
 *   description: Account management endpoints
 */

/**
 * @swagger
 * /accounts:
 *   post:
 *     summary: Create a new account
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - accountTypeId
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID of the user who owns the account
 *               accountTypeId:
 *                 type: string
 *                 description: Account type ID (reference)
 *               initialAmount:
 *                 type: number
 *                 default: 0
 *                 description: Initial amount of the account
 *     responses:
 *       201:
 *         description: Account created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /accounts:
 *   get:
 *     summary: Get all accounts with optional filters and pagination
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: searchTerm
 *         schema:
 *           type: string
 *         description: Search by user name or account type
 *       - in: query
 *         name: status
 *         schema:
 *           type: boolean
 *         description: Filter by status (true/false)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of accounts per page
 *     responses:
 *       200:
 *         description: Successful login
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /accounts/{id}:
 *   get:
 *     summary: Get single account by ID
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Account ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Account fetched successfully
 *       404:
 *         description: Account not found
 */

/**
 * @swagger
 * /accounts/{id}:
 *   patch:
 *     summary: Update account details by ID
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Account ID to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               accountTypeId:
 *                 type: string
 *                 description: New account type ID
 *               initialAmount:
 *                 type: number
 *                 description: New initial amount
 *     responses:
 *       200:
 *         description: Account updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Account not found
 */

/**
 * @swagger
 * /accounts/{id}:
 *   delete:
 *     summary: Delete an account by ID
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Account ID to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Account deleted successfully
 *       404:
 *         description: Account not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Account:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Account ID
 *         userId:
 *           type: string
 *           description: User ID who owns the account
 *         accountTypeId:
 *           type: string
 *           description: Account type ID
 *         initialAmount:
 *           type: number
 *           description: Initial amount of the account
 *         status:
 *           type: boolean
 *           description: Active/inactive status
 *           default: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when the account was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when last updated
 */
