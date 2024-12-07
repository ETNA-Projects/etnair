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

// Define routes for reservations
router.get('/', getBookings); // Route to get all reservations
router.get('/mesReservations', getMyBookings); // Route to get all reservations of a user
router.get('/search', searchBookings); // Route to search reservations
router.get('/:id', getBookingById); // Route to get a reservation by ID
router.post('/', createBooking); // Route to create a new reservation
router.put('/:id', updateBooking); // Route to update a reservation
router.delete('/:id', deleteBooking); // Route to delete a reservation

module.exports = router;
