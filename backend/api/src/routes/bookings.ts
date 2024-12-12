import express from 'express';
import {
    getBookings,
    getBookingById,
    createBooking,
    updateBooking,
    deleteBooking,
    searchBookings,
    getMyBookings,
} from '../controllers/bookingController';

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Booking:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: The booking ID.
 *         start_date:
 *           type: string
 *           format: date
 *           description: The start date of the booking.
 *         end_date:
 *           type: string
 *           format: date
 *           description: The end date of the booking.
 *         user_id:
 *           type: integer
 *           description: The ID of the user who made the booking.
 *         listing_id:
 *           type: integer
 *           description: The ID of the listing being booked.
 *         status:
 *           type: string
 *           enum: [confirmed, pending, cancelled]
 *           description: The status of the booking.
 *         booking_date:
 *           type: string
 *           format: date-time
 *           description: The date when the booking was made.
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: The date when the booking was created.
 *         created_by:
 *           type: integer
 *           description: The ID of the user who created the booking.
 *         updated_at:
 *           type: string
 *           format: date-time
 *           description: The date when the booking was last updated.
 *         updated_by:
 *           type: integer
 *           description: The ID of the user who last updated the booking.
 */

/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Retrieve a list of bookings
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: A list of bookings.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       500:
 *         description: Server error.
 */
router.get('/', getBookings);

/**
 * @swagger
 * /bookings/mesReservations:
 *   get:
 *     summary: Retrieve a list of bookings for the authenticated user
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: A list of bookings for the authenticated user.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Missing user ID.
 *       500:
 *         description: Server error.
 */
router.get('/mesReservations', getMyBookings);

/**
 * @swagger
 * /bookings/search:
 *   get:
 *     summary: Search for bookings with filters
 *     tags: [Bookings]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: The search query.
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: The page number.
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: The number of results per page.
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: The field to sort by.
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: The sort order.
 *       - in: query
 *         name: filters
 *         schema:
 *           type: string
 *         description: The filters to apply.
 *     responses:
 *       200:
 *         description: A list of bookings matching the search criteria.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Booking'
 *       500:
 *         description: Server error.
 */
router.get('/search', searchBookings);

/**
 * @swagger
 * /bookings/{id}:
 *   get:
 *     summary: Retrieve a booking by ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The booking ID.
 *     responses:
 *       200:
 *         description: The booking details.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Invalid booking ID.
 *       404:
 *         description: Booking not found.
 *       500:
 *         description: Server error.
 */
router.get('/:id', getBookingById);

/**
 * @swagger
 * /bookings:
 *   post:
 *     summary: Create a new booking
 *     tags: [Bookings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               annonce_id:
 *                 type: integer
 *                 description: The ID of the listing being booked.
 *               user_id:
 *                 type: integer
 *                 description: The ID of the user making the booking.
 *               start_date:
 *                 type: string
 *                 format: date
 *                 description: The start date of the booking.
 *               end_date:
 *                 type: string
 *                 format: date
 *                 description: The end date of the booking.
 *               statut:
 *                 type: string
 *                 enum: [confirmed, pending, cancelled]
 *                 description: The status of the booking.
 *     responses:
 *       201:
 *         description: The booking was successfully created.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Missing required fields.
 *       500:
 *         description: Server error.
 */
router.post('/', createBooking);

/**
 * @swagger
 * /bookings/{id}:
 *   put:
 *     summary: Update a booking by ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The booking ID.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               listing_id:
 *                 type: integer
 *                 description: The ID of the listing being booked.
 *               user_id:
 *                 type: integer
 *                 description: The ID of the user making the booking.
 *               start_date:
 *                 type: string
 *                 format: date
 *                 description: The start date of the booking.
 *               end_date:
 *                 type: string
 *                 format: date
 *                 description: The end date of the booking.
 *               statut:
 *                 type: string
 *                 enum: [confirmed, pending, cancelled]
 *                 description: The status of the booking.
 *     responses:
 *       200:
 *         description: The booking was successfully updated.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Booking'
 *       400:
 *         description: Invalid booking ID or missing update data.
 *       500:
 *         description: Server error.
 */
router.put('/:id', updateBooking);

/**
 * @swagger
 * /bookings/{id}:
 *   delete:
 *     summary: Delete a booking by ID
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The booking ID.
 *     responses:
 *       204:
 *         description: The booking was successfully deleted.
 *       400:
 *         description: Invalid booking ID.
 *       500:
 *         description: Server error.
 */
router.delete('/:id', deleteBooking);

module.exports = router;