/**
 * @swagger
 * tags:
 *   name: AccountTypes
 *   description: Account Type management endpoints
 */

/**
 * @swagger
 * /account-types:
 *   post:
 *     summary: Create a new account type
 *     tags: [AccountTypes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - data
 *               - file
 *             properties:
 *               data:
 *                 type: string
 *                 description: JSON string with account type details (name, type)
 *                 example: '{"name":"My Bank Account","type":"BANK"}'
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Icon image file
 *     responses:
 *       201:
 *         description: Account type created successfully
 *       400:
 *         description: Invalid input
 *       403:
 *         description: Forbidden (Not authorized)
 */

/**
 * @swagger
 * /account-types:
 *   get:
 *     summary: Get all account types with optional filters
 *     tags: [AccountTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: searchTerm
 *         schema:
 *           type: string
 *         description: Search by account type name
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [BANK, WALLET, CASH]
 *         description: Filter by account type
 *       - in: query
 *         name: status
 *         schema:
 *           type: boolean
 *         description: Filter by status (true or false)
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
 *         description: Number of account types per page
 *     responses:
 *       200:
 *         description: A paginated list of account types
 */

/**
 * @swagger
 * /account-types/{id}:
 *   get:
 *     summary: Get single account type by ID
 *     tags: [AccountTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Account type ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Account type fetched successfully
 *       404:
 *         description: Account type not found
 */

/**
 * @swagger
 * /account-types/{id}:
 *   patch:
 *     summary: Update account type by ID
 *     tags: [AccountTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Account type ID to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               data:
 *                 type: string
 *                 description: JSON string with updated account type fields
 *                 example: '{"name":"Updated Wallet","type":"WALLET","status":true}'
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: (Optional) New icon image file
 *     responses:
 *       200:
 *         description: Account type updated successfully
 *       400:
 *         description: Invalid input
 *       403:
 *         description: Forbidden (Not authorized)
 *       404:
 *         description: Account type not found
 */

/**
 * @swagger
 * /account-types/{id}/status:
 *   patch:
 *     summary: Update account type status (activate/deactivate)
 *     tags: [AccountTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Account type ID to update status
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: boolean
 *                 description: New status for the account type
 *     responses:
 *       200:
 *         description: Account type status updated successfully
 *       400:
 *         description: Invalid input
 *       403:
 *         description: Forbidden (Not authorized)
 *       404:
 *         description: Account type not found
 */

/**
 * @swagger
 * /account-types/{id}:
 *   delete:
 *     summary: Delete an account type by ID
 *     tags: [AccountTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Account type ID to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Account type deleted successfully
 *       403:
 *         description: Forbidden (Not authorized)
 *       404:
 *         description: Account type not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     AccountType:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Account type ID
 *           example: "64e3a1f034b3a9f4c6d2e7b1"
 *         name:
 *           type: string
 *           description: Name of the account type
 *           example: "Bank Account"
 *         type:
 *           type: string
 *           enum: [BANK, WALLET, CASH]
 *           description: Account type category
 *         iconUrl:
 *           type: string
 *           description: URL of the icon image
 *         status:
 *           type: boolean
 *           description: Active/inactive status
 *           default: true
 *         createdBy:
 *           type: string
 *           description: User ID who created this account type
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when last updated
 */
