/**
 * @swagger
 * tags:
 *   name: ZakatDonations
 *   description: Zakat and Donation management endpoints
 */

/**
 * @swagger
 * /zakat-donations:
 *   post:
 *     summary: Create a new zakat or donation record
 *     tags: [ZakatDonations]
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
 *               - type
 *               - amount
 *               - date
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID of the user making the zakat or donation
 *               type:
 *                 type: string
 *                 enum: [ZAKAT, DONATION]
 *                 description: Type of the record
 *               amount:
 *                 type: number
 *                 description: Amount given
 *               note:
 *                 type: string
 *                 description: Optional note
 *               date:
 *                 type: string
 *                 format: date-time
 *                 description: Date of giving
 *     responses:
 *       201:
 *         description: Zakat or donation record created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /zakat-donations:
 *   get:
 *     summary: Get all zakat and donation records with optional filters and pagination
 *     tags: [ZakatDonations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [ZAKAT, DONATION]
 *         description: Filter by record type
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *         description: Filter by user ID
 *       - in: query
 *         name: dateFrom
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Filter records from this date (inclusive)
 *       - in: query
 *         name: dateTo
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Filter records up to this date (inclusive)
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
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: A paginated list of zakat and donation records
 */

/**
 * @swagger
 * /zakat-donations/{id}:
 *   get:
 *     summary: Get a single zakat or donation record by ID
 *     tags: [ZakatDonations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Zakat or donation record ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ZakatDonation'
 *       404:
 *         description: Record not found
 */

/**
 * @swagger
 * /zakat-donations/{id}:
 *   patch:
 *     summary: Update a zakat or donation record by ID
 *     tags: [ZakatDonations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Record ID to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [ZAKAT, DONATION]
 *               amount:
 *                 type: number
 *               note:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Record updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Record not found
 */

/**
 * @swagger
 * /zakat-donations/{id}:
 *   delete:
 *     summary: Delete a zakat or donation record by ID
 *     tags: [ZakatDonations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Record ID to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record deleted successfully
 *       404:
 *         description: Record not found
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ZakatDonation:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Record ID
 *           example: "64e3a1f034b3a9f4c6d2e7b1"
 *         userId:
 *           type: string
 *           description: User ID who made the zakat or donation
 *         type:
 *           type: string
 *           enum: [ZAKAT, DONATION]
 *           description: Record type
 *         amount:
 *           type: number
 *           description: Amount given
 *           example: 1000
 *         note:
 *           type: string
 *           description: Optional note
 *         date:
 *           type: string
 *           format: date-time
 *           description: Date when the zakat or donation was made
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Record creation timestamp
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Record last updated timestamp
 */
