/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Transaction management endpoints
 */

/**
 * @swagger
 * /transactions:
 *   post:
 *     summary: Create a new transaction
 *     tags: [Transactions]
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
 *               - fromAccountId
 *               - type
 *               - amount
 *               - date
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID of the user who owns the transaction
 *               fromAccountId:
 *                 type: string
 *                 description: Account ID from which money is spent or transferred
 *               toAccountId:
 *                 type: string
 *                 nullable: true
 *                 description: Account ID to which money is transferred (for TRANSFER type)
 *               categoryId:
 *                 type: string
 *                 nullable: true
 *                 description: Category ID (for INCOME or EXPENSE types)
 *               type:
 *                 type: string
 *                 enum: [INCOME, EXPENSE, TRANSFER]
 *                 description: Type of transaction
 *               amount:
 *                 type: number
 *                 description: Transaction amount
 *               note:
 *                 type: string
 *                 description: Optional note about the transaction
 *               date:
 *                 type: string
 *                 format: date-time
 *                 description: Date of the transaction
 *     responses:
 *       201:
 *         description: Transaction created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /transactions:
 *   get:
 *     summary: Get all transactions with optional filters and pagination
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: searchTerm
 *         schema:
 *           type: string
 *         description: Search by note or category
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [INCOME, EXPENSE, TRANSFER]
 *         description: Filter by transaction type
 *       - in: query
 *         name: dateFrom
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Filter transactions from this date (inclusive)
 *       - in: query
 *         name: dateTo
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Filter transactions up to this date (inclusive)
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
 *         description: Number of transactions per page
 *     responses:
 *       200:
 *         description: A paginated list of transactions
 */

/**
 * @swagger
 * /transactions/{id}:
 *   get:
 *     summary: Get single transaction by ID
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Transaction ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Transaction fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 *       404:
 *         description: Transaction not found
 */

/**
 * @swagger
 * /transactions/{id}:
 *   patch:
 *     summary: Update transaction by ID
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Transaction ID to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fromAccountId:
 *                 type: string
 *               toAccountId:
 *                 type: string
 *                 nullable: true
 *               categoryId:
 *                 type: string
 *                 nullable: true
 *               type:
 *                 type: string
 *                 enum: [INCOME, EXPENSE, TRANSFER]
 *               amount:
 *                 type: number
 *               note:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Transaction updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Transaction not found
 */

/**
 * @swagger
 * /transactions/{id}:
 *   delete:
 *     summary: Delete a transaction by ID
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Transaction ID to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Transaction deleted successfully
 *       404:
 *         description: Transaction not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Transaction:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Transaction ID
 *           example: "64e3a1f034b3a9f4c6d2e7b1"
 *         userId:
 *           type: string
 *           description: User who owns the transaction
 *         fromAccountId:
 *           type: string
 *           description: Source account ID
 *         toAccountId:
 *           type: string
 *           nullable: true
 *           description: Destination account ID (for transfers)
 *         categoryId:
 *           type: string
 *           nullable: true
 *           description: Category ID (for income or expense)
 *         type:
 *           type: string
 *           enum: [INCOME, EXPENSE, TRANSFER]
 *           description: Transaction type
 *         amount:
 *           type: number
 *           description: Transaction amount
 *           example: 2500
 *         note:
 *           type: string
 *           description: Optional note
 *         date:
 *           type: string
 *           format: date-time
 *           description: Transaction date
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: When the transaction was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: When the transaction was last updated
 */
